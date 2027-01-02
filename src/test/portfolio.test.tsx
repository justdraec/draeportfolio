import { existsSync } from "node:fs";
import { phoneDemo, tabletDemo } from "@/data/appDemo";
import { appMilestones } from "@/data/appMilestones";
import { graphicsMilestones, graphicsSlides } from "@/data/graphicsStory";
import { motionHits, motionLoops } from "@/data/motionStory";
import { projectShowcases } from "@/data/projectShowcase";
import { describe, it, expect, vi } from "vitest";
import { act, render, screen, fireEvent, within } from "@testing-library/react";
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

  it("goes straight from the hero to About, with no strips in between", () => {
    renderAt();
    const about = document.querySelector("#about") as HTMLElement;
    const hero = document.querySelector("main section") as HTMLElement;
    expect(hero).not.toBe(about);
    expect(screen.queryByRole("region", { name: "Results" })).toBeNull();
    // About's sheet is the very next thing after the hero
    expect(hero.nextElementSibling?.contains(about)).toBe(true);
  });

  it("labels the contact button for what it really does when no form service is set", () => {
    renderAt();
    const contact = document.querySelector("#contact") as HTMLElement;
    expect(within(contact).getByRole("button", { name: "OPEN EMAIL DRAFT" })).toBeInTheDocument();
    expect(within(contact).queryByRole("button", { name: "SEND" })).toBeNull();
    expect(contact).toHaveTextContent("Opens your email app");
  });

  it("reveals About Me with the scroll, and hides it again on the way back up", () => {
    const { container } = renderAt();
    const about = container.querySelector<HTMLElement>("#about")!;
    let scrolled = 0;
    vi.spyOn(about, "offsetHeight", "get").mockReturnValue(window.innerHeight);
    vi.spyOn(about, "getBoundingClientRect").mockImplementation(() => ({ top: 700 - scrolled }) as DOMRect);
    vi.spyOn(window, "scrollY", "get").mockImplementation(() => scrolled);
    const heading = within(about).getByRole("heading");
    const lastWord = [...about.querySelectorAll<HTMLElement>('[data-scrub="word"]')].at(-1)!;
    const opacityAt = (y: number) => {
      scrolled = y;
      fireEvent.scroll(window);
      return [heading, lastWord].map((el) => Number(el.style.opacity));
    };

    expect(opacityAt(0)).toEqual([0, 0]);
    expect(opacityAt(300)).toEqual([1, 0]);
    expect(opacityAt(700)).toEqual([1, 1]);
    expect(opacityAt(0)).toEqual([0, 0]);
    expect(about.textContent).toContain("products like Laundrae (live on Google Play), wire production n8n & Make.com");
    vi.restoreAllMocks();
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

  it("opens a project's own page from the deck, and closes", () => {
    renderAt();
    fireEvent.click(screen.getByRole("button", { name: "Open Automations projects" }));

    const page = screen.getByRole("dialog", { name: "Automations projects" });
    expect(within(page).getByRole("heading", { name: "Automations" })).toBeInTheDocument();
    fireEvent.click(within(page).getByRole("button", { name: /All projects/i }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("tells the Apps design story in 7 milestones, and Escape in the viewer keeps the page open", () => {
    renderAt("/projects/apps");
    const page = screen.getByRole("dialog", { name: "Apps projects" });
    const story = within(page).getByRole("region", { name: "How Apps was designed" });
    // The whole page keeps the Apps card's colour.
    expect(story).toHaveStyle({ background: "#00c5ad", color: "#04241f" });
    expect(within(story).getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual([
      "First version",
      "Moved to Android",
      "Built around the day",
      "Became Laundrae",
      "Machines you can see",
      "A cleaner look",
      "On Google Play",
    ]);

    fireEvent.click(within(story).getByRole("button", { name: "Enlarge First dashboard, First version" }));
    const next = within(story).getByRole("button", { name: "Next image", hidden: true });
    fireEvent.click(next);
    expect(within(story).getByRole("img", { name: "First website", hidden: true })).toBeInTheDocument();

    fireEvent.keyDown(next, { key: "Escape" });
    expect(within(story).queryByRole("button", { name: "Next image", hidden: true })).toBeNull();
    expect(screen.getByRole("dialog", { name: "Apps projects" })).toBeInTheDocument();
  });

  it("opens Apps with the versions flipping to today, then walks through the tabs until paused", async () => {
    vi.useFakeTimers();
    try {
      renderAt("/projects/apps");
      const page = screen.getByRole("dialog", { name: "Apps projects" });
      const device = within(page).getByRole("img", { name: /Laundrae app, from its first version/i });
      const label = () => device.firstElementChild?.textContent;
      const wait = async (ms: number) => {
        for (let t = 0; t < ms; t += 50) await act(async () => void vi.advanceTimersByTime(50));
      };
      expect(within(page).queryAllByRole("figure")).toHaveLength(0);
      expect(label()).toBe("Oct 13");
      await wait(3000);
      expect(label()).toBe("Today");
      await wait(1600);
      expect(label()).toBe("Dashboard");
      await wait(3300);
      expect(label()).toBe("Business");

      fireEvent.click(within(page).getByRole("button", { name: "Pause" }));
      await wait(8000);
      expect(label()).toBe("Business");
      fireEvent.click(within(page).getByRole("button", { name: "Play" }));
      await wait(3400);
      expect(label()).toBe("Process");
    } finally {
      vi.useRealTimers();
    }
  });

  it("opens Graphics with the slides passing by until paused, and lets a tap pick one", async () => {
    vi.useFakeTimers();
    try {
      renderAt("/projects/graphics");
      const page = screen.getByRole("dialog", { name: "Graphics projects" });
      const deck = within(page).getByRole("group", { name: /Laundrae carousel/ });
      const front = () => deck.querySelector("[aria-current]")?.getAttribute("aria-label");
      const wait = async (ms: number) => {
        for (let t = 0; t < ms; t += 50) await act(async () => void vi.advanceTimersByTime(50));
      };
      expect(within(page).queryAllByRole("figure")).toHaveLength(0);
      expect(front()).toBe("From drop-off to claim");
      await wait(1700);
      expect(front()).toBe("Receive the order");

      fireEvent.click(within(page).getByRole("button", { name: "Pause" }));
      await wait(6000);
      expect(front()).toBe("Receive the order");
      fireEvent.click(within(deck).getByRole("button", { name: "Move it to the dryer" }));
      expect(front()).toBe("Move it to the dryer");
      // jsdom has no PointerEvent, so send the positions on mouse events
      fireEvent(deck, new MouseEvent("pointerdown", { bubbles: true, clientX: 200 }));
      fireEvent(deck, new MouseEvent("pointerup", { bubbles: true, clientX: 100 }));
      expect(front()).toBe("Fold and pack");

      fireEvent.click(within(page).getByRole("button", { name: "Play" }));
      await wait(1700);
      expect(front()).toBe("Put it on a shelf");
    } finally {
      vi.useRealTimers();
    }
  });

  it("keeps the Graphics slides still for reduced motion, and rests them in a hidden tab", async () => {
    vi.useFakeTimers();
    const wait = async (ms: number) => {
      for (let t = 0; t < ms; t += 50) await act(async () => void vi.advanceTimersByTime(50));
    };
    const front = () => document.querySelector(".gfx-deck [aria-current]")?.getAttribute("aria-label");
    const media = vi.spyOn(window, "matchMedia");
    const plain = window.matchMedia("");
    const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(false);
    try {
      media.mockImplementation((query) => ({ ...plain, media: query, matches: query.includes("reduced-motion") }));
      const { unmount } = renderAt("/projects/graphics");
      await wait(4000);
      expect(front()).toBe("From drop-off to claim");
      expect(screen.getByRole("button", { name: "Play" })).toBeInTheDocument();
      unmount();

      media.mockImplementation((query) => ({ ...plain, media: query, matches: false }));
      renderAt("/projects/graphics");
      hidden.mockReturnValue(true);
      fireEvent(document, new Event("visibilitychange"));
      await wait(4000);
      expect(front()).toBe("From drop-off to claim");
      hidden.mockReturnValue(false);
      fireEvent(document, new Event("visibilitychange"));
      await wait(1700);
      expect(front()).toBe("Receive the order");
    } finally {
      media.mockRestore();
      hidden.mockRestore();
      vi.useRealTimers();
    }
  });

  it("sorts the Graphics work into 6 chapters below the opening", () => {
    renderAt("/projects/graphics");
    const story = screen.getByRole("region", { name: "How Graphics was designed" });
    // The chapters sit on the Graphics card's own colour
    expect(story).toHaveStyle({ background: projectShowcases.find((p) => p.key === "graphics")!.color });
    expect(within(story).getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual([
      "Finding the logo",
      "First campaign",
      "The claim ticket logo",
      "Launch posters and a flyer",
      "Ads and posts",
      "An 8-slide carousel",
    ]);
    fireEvent.click(within(story).getByRole("button", { name: "Enlarge A5 print flyer, Launch posters and a flyer" }));
    expect(within(story).getByRole("img", { name: "A5 print flyer", hidden: true })).toBeInTheDocument();
  });

  it("every milestone and demo image exists on disk", () => {
    const files = [
      ...[...appMilestones, ...graphicsMilestones].flatMap((m) => m.shots.map((s) => s.src)),
      ...graphicsSlides.map((s) => s.src),
      ...[tabletDemo, phoneDemo].flatMap((d) => [...d.versions, ...d.tabs].map((s) => s.src)),
    ];
    expect(files.filter((f) => !existsSync(`public${f}`))).toEqual([]);
  });

  it("opens Motion straight from its link in its card's colour, with a silent wall that pauses", () => {
    renderAt("/projects/motion");
    const page = screen.getByRole("dialog", { name: "Motion projects" });
    expect(page).toHaveStyle({ backgroundColor: projectShowcases.find((p) => p.key === "motion")!.color });
    expect(within(page).queryAllByRole("figure")).toHaveLength(0);

    const wall = within(page).getByRole("img", { name: /ads and explainer videos/i });
    const videos = [...wall.querySelectorAll("video")];
    expect(videos.length).toBeGreaterThan(0);
    // Silent, and nothing downloads until a video comes into view.
    expect(videos.every((v) => v.muted && v.getAttribute("preload") === "none")).toBe(true);

    fireEvent.click(within(page).getByRole("button", { name: "Pause" }));
    expect(within(page).getByRole("button", { name: "Play" })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("starts the Motion wall paused for people who ask for less movement", () => {
    vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("reduced-motion") }));
    try {
      renderAt("/projects/motion");
      const page = screen.getByRole("dialog", { name: "Motion projects" });
      expect(within(page).getByRole("button", { name: "Play" })).toBeInTheDocument();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("leads Motion with the growth so far and every 100K+ video, silent until watched with sound", () => {
    renderAt("/projects/motion");
    const samples = screen.getByRole("region", { name: "All Motion samples" });
    const headings = within(samples).getAllByRole("heading", { level: 2 }).map((h) => h.textContent?.trim());
    expect(headings.slice(0, 7)).toEqual([
      "6.6M views in 21 days",
      "3M views in 5 days",
      "2.8M views in 8 days",
      "267K views",
      "119K views",
      "115K views",
      "Ads for my own app",
    ]);
    expect(within(samples).getByRole("img", { name: /total views from 12 December to 1 January, rising to 6\.6M/i })).toBeInTheDocument();

    const loops = [...samples.querySelectorAll("video")];
    expect(loops).toHaveLength(5);
    expect(loops.every((v) => v.muted && v.getAttribute("preload") === "none")).toBe(true);

    for (const [name, slug] of [
      ["Duyan sa Bundok", "duyan-sa-bundok"],
      ["Kamang de-gulong", "kamang-de-gulong"],
      ["Camping sa Puno", "camping-sa-puno"],
      ["WiFi extender", "wifi-extender"],
      ["Fast charger", "fast-charger"],
    ]) {
      fireEvent.click(within(samples).getByRole("button", { name: `Watch with sound: ${name}` }));
      expect(samples.querySelector("dialog video")).toHaveAttribute("src", `/assets/videos/xplained/xplained-${slug}.mp4`);
      fireEvent.click(within(samples).getByRole("button", { name: "Close", hidden: true }));
      expect(samples.querySelector("dialog")).toBeNull();
    }
  });

  it("shows a day's views when pointing at the Motion chart", () => {
    renderAt("/projects/motion");
    const chart = document.querySelector(".mreel-chart")!;
    // jsdom has no PointerEvent, so a mouse event carries the position.
    fireEvent(chart, new MouseEvent("pointermove", { bubbles: true, clientX: 0 }));
    expect(chart).toHaveTextContent("484 total views");
    fireEvent.pointerLeave(chart);
    expect(chart).not.toHaveTextContent("484 total views");
  });

  it("lists every Motion video by type of work and plays each kind in the full-size player", () => {
    renderAt("/projects/motion");
    const page = screen.getByRole("dialog", { name: "Motion projects" });
    const samples = within(page).getByRole("region", { name: "All Motion samples" });
    const count = (name: string) =>
      within(within(samples).getByRole("region", { name })).getAllByRole("button", { name: /^Play / }).length;
    expect(count("Ads for my own app")).toBe(14);
    expect(count("Explainers that sell")).toBe(8);
    expect(count("Gaming Shorts")).toBe(20);
    // No full video loads until one is opened.
    expect(samples.querySelector("dialog")).toBeNull();

    fireEvent.click(within(samples).getByRole("button", { name: "Play Power bank" }));
    expect(samples.querySelector("dialog video")).toHaveAttribute("src", "/assets/videos/xplained/xplained-power-bank.mp4");
    fireEvent.click(within(samples).getByRole("button", { name: "Next video", hidden: true }));
    expect(samples.querySelector("dialog video")).not.toHaveAttribute("src", "/assets/videos/xplained/xplained-power-bank.mp4");

    // Escape closes the player and keeps the page open.
    fireEvent.keyDown(within(samples).getByRole("button", { name: "Next video", hidden: true }), { key: "Escape" });
    expect(samples.querySelector("dialog video")).toBeNull();
    expect(screen.getByRole("dialog", { name: "Motion projects" })).toBeInTheDocument();

    fireEvent.click(within(samples).getByRole("button", { name: "Play His first GTA 6 cop chase" }));
    expect(samples.querySelector("iframe")).toHaveAttribute(
      "src",
      expect.stringContaining("youtube-nocookie.com/embed/vYeg4bkpEyc"),
    );
  });

  it("every Motion video and poster exists on disk, and creators' footage stays on YouTube", () => {
    const shots = projectShowcases.find((p) => p.key === "motion")!.shots;
    const files = [
      ...motionLoops.flatMap((l) => [l.src, l.poster]),
      ...motionHits.map((h) => h.loop),
      ...shots.flatMap((s) => [s.src, ...(s.videoSrc ? [s.videoSrc] : [])]),
    ];
    expect(files.filter((f) => !f || !existsSync(`public${f}`))).toEqual([]);
    expect(shots.every((s) => Boolean(s.videoSrc) !== Boolean(s.youtubeId))).toBe(true);
    expect(shots.filter((s) => s.src.includes("/clips/")).every((s) => s.youtubeId && !s.videoSrc)).toBe(true);
  });
});
