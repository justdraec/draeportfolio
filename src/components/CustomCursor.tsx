import { useEffect, useRef } from "react";

const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const isTouch = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

  useEffect(() => {
    if (isTouch) return;
    const cursor = cursorRef.current;
    if (!cursor) return;

    let curX = 0, curY = 0, tgtX = 0, tgtY = 0;
    let hovering = false;

    const onMove = (e: MouseEvent) => {
      tgtX = e.clientX;
      tgtY = e.clientY;
    };

    const onOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("a, button, [role='button'], input, textarea, select, .cursor-hover")) {
        hovering = true;
      }
    };
    const onOut = () => { hovering = false; };

    let raf: number;
    const tick = () => {
      curX += (tgtX - curX) * 0.15;
      curY += (tgtY - curY) * 0.15;
      cursor.style.left = curX + "px";
      cursor.style.top = curY + "px";

      if (hovering) {
        cursor.style.width = "44px";
        cursor.style.height = "44px";
        cursor.style.background = "transparent";
        cursor.style.border = "2px solid white";
      } else {
        cursor.style.width = "10px";
        cursor.style.height = "10px";
        cursor.style.background = "white";
        cursor.style.border = "none";
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      cancelAnimationFrame(raf);
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <div
      ref={cursorRef}
      id="custom-cursor"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: 10,
        height: 10,
        borderRadius: "50%",
        background: "white",
        pointerEvents: "none",
        zIndex: 9999,
        mixBlendMode: "difference",
        transform: "translate(-50%, -50%)",
        transition: "width 0.2s ease, height 0.2s ease, background 0.2s ease, border 0.2s ease",
      }}
    />
  );
};

export default CustomCursor;
