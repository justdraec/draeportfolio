import { useEffect } from "react";

/**
 * Plays the reveal on every .reveal-heading / .reveal-row once it scrolls into view (reference
 * portfolio: headings grow and sharpen, rows fade in). Skipped for reduced motion and where
 * IntersectionObserver is missing, so content is never left hidden.
 */
export const useScrollReveal = () => {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const targets = Array.from(document.querySelectorAll<HTMLElement>(".reveal-heading, .reveal-row"));
    // Anything already on screen at load shows straight away, with no animation.
    targets.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-revealed");
    });
    root.classList.add("reveal-ready");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }),
      { rootMargin: "0px 0px -12% 0px", threshold: 0.15 },
    );
    targets.forEach((el) => !el.classList.contains("is-revealed") && observer.observe(el));
    return () => {
      observer.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);
};
