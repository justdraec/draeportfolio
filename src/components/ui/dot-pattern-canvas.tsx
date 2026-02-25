import { useRef, useEffect, useCallback } from "react";

interface DotPatternCanvasProps {
  /** Gap between dot centers in px */
  gap?: number;
  /** Base dot radius in px */
  baseRadius?: number;
  /** Base dot color as [r, g, b] */
  baseColor?: [number, number, number];
  /** Base dot opacity 0-1 */
  baseOpacity?: number;
  /** Spotlight color as [r, g, b] */
  spotlightColor?: [number, number, number];
  /** Spotlight radius in px */
  spotlightRadius?: number;
  /** Max extra radius when spotlit */
  spotlightGrow?: number;
  /** Enable ambient wave */
  wave?: boolean;
  className?: string;
}

const DotPatternCanvas = ({
  gap = 28,
  baseRadius = 1.2,
  baseColor = [140, 140, 160],
  baseOpacity = 0.3,
  spotlightColor = [0, 220, 255],
  spotlightRadius = 180,
  spotlightGrow = 1.6,
  wave = true,
  className = "",
}: DotPatternCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });
  const rafRef = useRef<number>(0);

  const draw = useCallback(
    (time: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(dpr, dpr);

      const cols = Math.ceil(w / gap) + 1;
      const rows = Math.ceil(h / gap) + 1;
      const offsetX = ((w % gap) / 2);
      const offsetY = ((h % gap) / 2);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const isActive = mouseRef.current.active;
      const t = time * 0.001; // seconds

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = offsetX + col * gap;
          const y = offsetY + row * gap;

          // Ambient wave: subtle brightness/size oscillation
          let waveVal = 0;
          if (wave) {
            waveVal =
              Math.sin(col * 0.3 + t * 0.8) * 0.5 +
              Math.cos(row * 0.25 + t * 0.6) * 0.5;
            waveVal = waveVal * 0.35; // -0.35..0.35
          }

          let r = baseRadius + waveVal * 0.4;
          let opacity = baseOpacity + waveVal * 0.08;
          let cr = baseColor[0];
          let cg = baseColor[1];
          let cb = baseColor[2];

          // Spotlight
          if (isActive) {
            const dx = x - mx;
            const dy = y - my;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < spotlightRadius) {
              const factor = 1 - dist / spotlightRadius;
              const ease = factor * factor; // quadratic falloff
              r += spotlightGrow * ease;
              opacity = Math.min(1, opacity + 0.7 * ease);
              cr = Math.round(cr + (spotlightColor[0] - cr) * ease);
              cg = Math.round(cg + (spotlightColor[1] - cg) * ease);
              cb = Math.round(cb + (spotlightColor[2] - cb) * ease);
            }
          }

          ctx.beginPath();
          ctx.arc(x, y, Math.max(0.4, r), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${cr},${cg},${cb},${opacity})`;
          ctx.fill();
        }
      }

      ctx.restore();
      rafRef.current = requestAnimationFrame(draw);
    },
    [gap, baseRadius, baseColor, baseOpacity, spotlightColor, spotlightRadius, spotlightGrow, wave]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const onLeave = () => {
      mouseRef.current = { ...mouseRef.current, active: false };
    };

    const onTouch = (e: TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const touch = e.touches[0];
      if (touch) {
        mouseRef.current = {
          x: touch.clientX - rect.left,
          y: touch.clientY - rect.top,
          active: true,
        };
      }
    };

    const onTouchEnd = () => {
      mouseRef.current = { ...mouseRef.current, active: false };
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement!);

    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);
    canvas.addEventListener("touchmove", onTouch, { passive: true });
    canvas.addEventListener("touchend", onTouchEnd);

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      canvas.removeEventListener("touchmove", onTouch);
      canvas.removeEventListener("touchend", onTouchEnd);
    };
  }, [draw]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 ${className}`}
      style={{ pointerEvents: "auto" }}
    />
  );
};

export default DotPatternCanvas;
