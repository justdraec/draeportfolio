import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Index from "@/pages/Index";

/** Mirrors App.tsx: the home page also answers /projects/:key, with that project's page on top. */
const renderAt = (path = "/") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/projects/:key" element={<Index />} />
      </Routes>
    </MemoryRouter>,
  );

describe("drae.pro portfolio", () => {
  it("renders the core sections and keeps removed items out", () => {
    const { container } = renderAt();
    const text = container.textContent ?? "";

    expect(text).toContain("HI, I'M DRAE");
    expect(text).toContain("ABOUT ME");
    expect(text).toContain("SERVICES");
    expect(text).toContain("PROJECTS");
    expect(text).toContain("Pagadian City, Zamboanga del Sur, Philippines");
    expect(text).toContain(`© ${new Date().getFullYear()} Drae Cabatit`);

    // Floating 3D art is gone
    expect(container.querySelector(".studio-float-slow, .studio-float-delay")).toBeNull();

    for (const removed of ["Style Driven", "Built to Ship", "Real Outcomes", "Atelier Flow", "Canvas Flow", "Triggr Flow", "Y:2025", "© 2025"]) {
      expect(text).not.toContain(removed);
    }
  });

  it("says what a client gets up front and shows work before asking for contact", () => {
    renderAt();
    expect(screen.getByText("I build apps and automations that save your team hours every week.")).toBeInTheDocument();
    const about = document.querySelector("#about") as HTMLElement;
    expect(within(about).getByRole("link", { name: "SEE MY WORK ↓" })).toHaveAttribute("href", "#services");
    expect(within(about).queryByRole("link", { name: "CONTACT ME" })).toBeNull();
  });

  it("keeps the strip's repeated copies away from keyboards and screen readers", () => {
    renderAt();
    const strip = screen.getByRole("region", { name: "Tools and shipped work strip" });
    const links = within(strip).getAllByRole("link");
    // 5 top + 7 bottom real tiles; the loop copies are hidden
    expect(links).toHaveLength(12);
    expect(strip.querySelectorAll('a[aria-hidden="true"][tabindex="-1"]')).toHaveLength(12);
  });

  it("gives each project page its own title and restores the home title on close", () => {
    const homeTitle = document.title;
    renderAt("/projects/automations");
    expect(document.title).toContain("Automations");
    expect(document.title).toContain("Drae Cabatit");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(document.title).toBe(homeTitle);
  });

  it("locks the home page behind an open project page", () => {
    const { container } = renderAt("/projects/graphics");
    expect(container.querySelector("main")?.closest("[inert]")).not.toBeNull();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(container.querySelector("[inert]")).toBeNull();
  });

  it("shows services as 5 glass cards with tool icons and titles only, lifting on hover", () => {
    const { container } = renderAt();
    const services = container.querySelector("#services") as HTMLElement;
    const cards = services.querySelectorAll(".glass-card");
    expect(cards).toHaveLength(5);

    const first = within(cards[0] as HTMLElement);
    expect(first.getByRole("heading", { name: "Vibe-Coded Apps & MVPs" })).toBeInTheDocument();
    expect(first.getByRole("img", { name: "React" })).toBeInTheDocument();
    // Tools without a bundled logo get a lettered tile
    expect(within(cards[3] as HTMLElement).getByRole("img", { name: "CapCut" })).toBeInTheDocument();

    // No sample images or sample copy left in Services
    expect(services.querySelector(".concave-card, .orbit-item")).toBeNull();
    expect(services.textContent).not.toContain("SMART INBOX MANAGER RAG");

    fireEvent.mouseEnter(cards[2]);
    expect(cards[2]).toHaveAttribute("data-lift", "true");
    fireEvent.mouseLeave(services.querySelector(".glass-scene") as HTMLElement);
    expect(cards[2]).not.toHaveAttribute("data-lift");

    // A lifted card always leads somewhere: each one opens its project page
    fireEvent.click(within(cards[3] as HTMLElement).getByRole("link", { name: "See Promotional Videos & Motion work" }));
    expect(screen.getByRole("dialog", { name: "Motion projects" })).toBeInTheDocument();
  });

  it("shows the strongest results as still text that links to the work", () => {
    renderAt();
    const results = screen.getByRole("region", { name: "Results" });
    expect(results).toHaveTextContent("25 hrs");
    expect(results).toHaveTextContent("68 emails");
    fireEvent.click(within(results).getByRole("link", { name: /Live on Google Play/ }));
    expect(screen.getByRole("dialog", { name: "Apps projects" })).toBeInTheDocument();
  });

  it("labels the contact button for what it really does when no form service is set", () => {
    renderAt();
    const contact = document.querySelector("#contact") as HTMLElement;
    expect(within(contact).getByRole("button", { name: "OPEN EMAIL DRAFT" })).toBeInTheDocument();
    expect(within(contact).queryByRole("button", { name: "SEND" })).toBeNull();
    expect(contact).toHaveTextContent("Opens your email app");
  });

  it("shows projects as 4 colour-coded sticky stacked cards with bold titles", () => {
    renderAt();
    const stack = screen.getByRole("list", { name: "Projects" });
    const cards = ["Apps", "Automations", "Motion", "Graphics"].map((t) =>
      within(stack).getByRole("button", { name: `Open ${t} projects` }),
    );
    expect(new Set(cards.map((c) => c.style.background)).size).toBe(4);
    expect(cards[1]).toHaveTextContent("Automations");
    // Each card is offset one tab further down, so earlier cards stay visible as the stack builds.
    expect(cards.map((c) => (c.parentElement as HTMLElement).style.getPropertyValue("--i"))).toEqual(["0", "1", "2", "3"]);
  });

  it("opens a project's own page from the deck, swaps a side image into the centre, and closes", () => {
    renderAt();
    fireEvent.click(screen.getByRole("button", { name: "Open Apps projects" }));

    const page = screen.getByRole("dialog", { name: "Apps projects" });
    expect(within(page).getByRole("heading", { name: "Apps" })).toBeInTheDocument();
    expect(within(page).getAllByRole("figure")).toHaveLength(7);

    // The centre image is the first shot; clicking a side image swaps it in
    expect(within(page).getByRole("img", { name: /Tablet dashboard/i })).toHaveClass("object-contain");
    fireEvent.click(within(page).getByRole("button", { name: /Show Pickup · shelf lookup/i }));
    expect(within(page).getByRole("img", { name: /Pickup · shelf lookup/i })).toHaveClass("object-contain");

    fireEvent.click(within(page).getByRole("button", { name: /All projects/i }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("opens a project page straight from its link, plays the centre video, and closes on Escape", () => {
    renderAt("/projects/motion");
    const page = screen.getByRole("dialog", { name: "Motion projects" });
    const video = page.querySelector("video");
    expect(video).toHaveAttribute("src", "/assets/videos/laundrae-walkthrough-16x9.mp4");

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("lists every Motion sample below the collage, and plays a GTA 6 Short from YouTube in the centre", () => {
    renderAt("/projects/motion");
    const page = screen.getByRole("dialog", { name: "Motion projects" });
    const grid = within(page).getByRole("region", { name: "All Motion samples" });
    // 5 Laundrae ads + 10 Xplained reels + 20 clipping Shorts.
    expect(within(grid).getAllByRole("button")).toHaveLength(35);

    fireEvent.click(within(grid).getByRole("button", { name: /Xplained affiliate reel · Fast charger/ }));
    expect(page.querySelector("video")).toHaveAttribute("src", "/assets/videos/xplained/xplained-fast-charger.mp4");

    fireEvent.click(within(grid).getByRole("button", { name: /His first GTA 6 cop chase/ }));
    expect(page.querySelector("iframe")).toHaveAttribute(
      "src",
      expect.stringContaining("youtube-nocookie.com/embed/vYeg4bkpEyc"),
    );
  });
});
