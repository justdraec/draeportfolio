import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Smooth, gliding wheel scroll for the home page (like the reference portfolio). Off for visitors
 * who ask for reduced motion; touch keeps its native scroll. Paused while `paused` is true, e.g.
 * while a project page is open on top, which scrolls on its own.
 */
export const useSmoothScroll = (paused: boolean) => {
  useEffect(() => {
    if (typeof ResizeObserver === "undefined") return; // very old browsers and the test environment
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      anchors: true,
      // Anything inside a dialog (the project pages) scrolls natively.
      prevent: (node) => !!node.closest?.('[role="dialog"]'),
    });
    (window as Window & { __lenis?: Lenis }).__lenis = lenis;
    return () => {
      lenis.destroy();
      delete (window as Window & { __lenis?: Lenis }).__lenis;
    };
  }, []);

  useEffect(() => {
    const lenis = (window as Window & { __lenis?: Lenis }).__lenis;
    if (!lenis) return;
    if (paused) lenis.stop();
    else lenis.start();
  }, [paused]);
};
