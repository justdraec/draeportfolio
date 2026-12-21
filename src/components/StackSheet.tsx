import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * One "sheet" in the page stack (reference: each section slides up over the one before it).
 * The sheet scrolls normally until its bottom meets the bottom of the screen, then stays put while
 * the next sheet, one layer higher, slides over it.
 */
const StackSheet = ({ children, layer, last = false }: { children: ReactNode; layer: number; last?: boolean }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || last) return;
    const measure = () => setTop(Math.min(0, window.innerHeight - el.offsetHeight));
    measure();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    observer?.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [last]);

  return (
    <div ref={ref} className={last ? "relative" : "sticky"} style={{ top: last ? undefined : top, zIndex: layer }}>
      {children}
    </div>
  );
};

export default StackSheet;
