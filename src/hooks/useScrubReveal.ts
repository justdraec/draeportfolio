import { useLayoutEffect, type RefObject } from "react";

/** How far through `[from, to]` the timeline is, eased at both ends. */
const slice = (t: number, from: number, to: number) => {
  const k = Math.min(1, Math.max(0, (t - from) / (to - from)));
  return k * k * (3 - 2 * k);
};

const WORDS_FROM = 0.36;
const WORDS_TO = 0.86;
const WORD_LENGTH = 0.12;

/**
 * Ties a section's contents to the scrollbar: hidden before it arrives, fully shown by the time the
 * section fills the screen, and back again on the way up. Marked with data-scrub="fade | heading |
 * word", and data-from / data-to (0 to 1) for the first two. Skipped for reduced motion; without JS
 * nothing is ever hidden.
 */
export const useScrubReveal = (sectionRef: RefObject<HTMLElement>) => {
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const pieces = [...section.querySelectorAll<HTMLElement>("[data-scrub]")];
    const words = pieces.filter((el) => el.dataset.scrub === "word");

    const update = () => {
      const vh = window.innerHeight;
      const top = section.getBoundingClientRect().top;
      // The section stops here once it fills the screen, and the next one slides over it.
      const end = Math.min(0, vh - section.offsetHeight);
      // Never already part-way at the very top of the page.
      const start = Math.min(vh * 0.8, top + window.scrollY);
      const t = start > end ? Math.min(1, Math.max(0, (start - top) / (start - end))) : 1;

      pieces.forEach((el) => {
        if (el.dataset.scrub === "word") {
          const from = WORDS_FROM + (words.indexOf(el) / words.length) * (WORDS_TO - WORDS_FROM - WORD_LENGTH);
          el.style.opacity = String(slice(t, from, from + WORD_LENGTH));
          return;
        }
        const p = slice(t, Number(el.dataset.from), Number(el.dataset.to));
        el.style.transform = p < 1 ? `translateY(${(1 - p) * 36}px) scale(${0.86 + p * 0.14})` : "";
        el.style.pointerEvents = p < 0.5 ? "none" : "";
        if (el.dataset.scrub === "heading") {
          // The outline shows first, then the letters fill in.
          el.style.opacity = String(Math.min(1, p * 2.5));
          el.style.color = `rgba(0, 0, 0, ${p})`;
        } else {
          el.style.opacity = String(p);
        }
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    observer?.observe(document.body);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer?.disconnect();
      pieces.forEach((el) => ["opacity", "transform", "color", "pointer-events"].forEach((p) => el.style.removeProperty(p)));
    };
  }, [sectionRef]);
};
