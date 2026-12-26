import { existsSync, readFileSync } from "node:fs";
import { describe, it, expect, vi } from "vitest";
import { act, render, screen, fireEvent, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { automationFlows } from "@/data/automationsDemo";
import { automationsMilestones } from "@/data/automationsMilestones";
import { projectShowcases } from "@/data/projectShowcase";
import Index from "@/pages/Index";

const open = () => {
  const view = render(
    <MemoryRouter initialEntries={["/projects/automations"]}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/projects/:key" element={<Index />} />
      </Routes>
    </MemoryRouter>,
  );
  return { ...view, page: screen.getByRole("dialog", { name: "Automations projects" }) };
};
const wait = async (ms: number) => {
  for (let t = 0; t < ms; t += 50) await act(async () => void vi.advanceTimersByTime(50));
};
const says = () => document.querySelector(".ride-says")?.textContent;
const result = () => document.querySelector(".ride-result b")?.textContent;

describe("Automations page", () => {
  it("rides along a workflow to its result, moves to the next one, and stops while paused", async () => {
    vi.useFakeTimers();
    try {
      const { page } = open();
      expect(within(page).queryAllByRole("figure")).toHaveLength(0);
      expect(says()).toBe("A new lead comes in");
      await wait(950);
      expect(says()).toBe("AI gets the call ready");

      fireEvent.click(within(page).getByRole("button", { name: "Pause" }));
      await wait(6000);
      expect(says()).toBe("AI gets the call ready");
      fireEvent.click(within(page).getByRole("button", { name: "Play" }));

      await wait(7000);
      expect(result()).toBe("Lead called");
      await wait(3600);
      expect(result()).toBeUndefined();
      expect(says()).toBe("A new email arrives");
    } finally {
      vi.useRealTimers();
    }
  });

  it("shows the finished workflow and stays still for reduced motion, and rests in a hidden tab", async () => {
    vi.useFakeTimers();
    const media = vi.spyOn(window, "matchMedia");
    const plain = window.matchMedia("");
    const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(false);
    try {
      media.mockImplementation((query) => ({ ...plain, media: query, matches: query.includes("reduced-motion") }));
      const { unmount } = open();
      await wait(6000);
      expect(result()).toBe("Lead called");
      expect(screen.getByRole("button", { name: "Play" })).toBeInTheDocument();
      unmount();

      media.mockImplementation((query) => ({ ...plain, media: query, matches: false }));
      open();
      hidden.mockReturnValue(true);
      fireEvent(document, new Event("visibilitychange"));
      await wait(4000);
      expect(says()).toBe("A new lead comes in");
      hidden.mockReturnValue(false);
      fireEvent(document, new Event("visibilitychange"));
      await wait(950);
      expect(says()).toBe("AI gets the call ready");
    } finally {
      media.mockRestore();
      hidden.mockRestore();
      vi.useRealTimers();
    }
  });

  it("lists 6 chapters on the card's own colour, without the AI helpers", () => {
    const { page } = open();
    const story = within(page).getByRole("region", { name: "How Automations was designed" });
    expect(story).toHaveStyle({ background: projectShowcases.find((p) => p.key === "automations")!.color });
    expect(within(story).getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual([
      "A homebuilder's paperwork",
      "A booking flow that grew",
      "Reminders and daily lists",
      "Checks from the job site",
      "Finding and calling leads",
      "An inbox that sorts itself",
    ]);
    expect(page.textContent).not.toMatch(/AI helpers|Claude Code/);

    fireEvent.click(within(story).getByRole("button", { name: "Enlarge Inbox sorter, An inbox that sorts itself" }));
    expect(within(story).getByRole("img", { name: "Inbox sorter", hidden: true })).toBeInTheDocument();
  });

  it("has every image on disk, and every run follows real links between its steps", () => {
    const files = automationsMilestones.flatMap((m) => m.shots.map((s) => s.src));
    expect(files.filter((f) => !existsSync(`public${f}`))).toEqual([]);
    for (const { key, steps, links, path } of automationFlows) {
      const joined = links.map((l) => l.join(">"));
      expect(links.flat().filter((id) => !steps[id]), key).toEqual([]);
      expect(path.slice(1).map((id, i) => `${path[i]}>${id}`).filter((l) => !joined.includes(l)), key).toEqual([]);
    }
  });

  it("never names the client", () => {
    const text = ["src/data/automationsDemo.ts", "src/data/automationsMilestones.ts"].map((f) => readFileSync(f, "utf8")).join();
    expect(text).not.toMatch(/taylored|amplify/i);
  });
});
