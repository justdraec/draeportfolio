import { useRef, useEffect, memo } from "react";

/* ── Tunables ── */
const STAR_COUNT = 320;
const MIN_SPEED = 0.15;
const MAX_SPEED = 0.8;
const MAX_DEPTH = 1000;
const STREAK_FACTOR = 0.35; // length of motion streaks
const BASE_BRIGHTNESS = 0.5;
const TWINKLE_INTENSITY = 0.25;
const STAR_BASE_SIZE = 1.6;

interface Star {
  x: number;
  y: number;
  z: number;
  speed: number;
  phase: number; // twinkle offset
}

function createStar(maxDepth: number, randomZ = true): Star {
  return {
    x: (Math.random() - 0.5) * 2,
    y: (Math.random() - 0.5) * 2,
    z: randomZ ? Math.random() * maxDepth : maxDepth,
    speed: MIN_SPEED + Math.random() * (MAX_SPEED - MIN_SPEED),
    phase: Math.random() * Math.PI * 2,
  };
}

const StarfieldBackground = memo(() => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let animId = 0;

    const stars: Star[] = Array.from({ length: STAR_COUNT }, () =>
      createStar(MAX_DEPTH)
    );

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const draw = (time: number) => {
      const t = time * 0.001;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const fov = Math.min(w, h) * 0.8;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        // advance toward camera
        s.z -= s.speed;

        // recycle
        if (s.z <= 1) {
          Object.assign(s, createStar(MAX_DEPTH, false));
        }

        // perspective projection
        const scale = fov / s.z;
        const sx = cx + s.x * scale;
        const sy = cy + s.y * scale;

        // off-screen check
        if (sx < -10 || sx > w + 10 || sy < -10 || sy > h + 10) {
          Object.assign(s, createStar(MAX_DEPTH, false));
          continue;
        }

        // depth factor 0→1 (near→far)
        const depthNorm = 1 - s.z / MAX_DEPTH;
        const radius = STAR_BASE_SIZE * (0.3 + depthNorm * 0.7);

        // twinkle
        const twinkle =
          BASE_BRIGHTNESS +
          Math.sin(t * 1.5 + s.phase) * TWINKLE_INTENSITY * 0.5 +
          Math.sin(t * 3.7 + s.phase * 2.3) * TWINKLE_INTENSITY * 0.5;
        const alpha = Math.min(1, Math.max(0.05, depthNorm * twinkle));

        // slight blue-white colour shift by depth
        const warmth = Math.round(200 + depthNorm * 55);
        ctx.fillStyle = `rgba(${warmth},${warmth},255,${alpha})`;

        // streak for near stars
        const streak = depthNorm * STREAK_FACTOR * s.speed * 6;
        if (streak > 0.8) {
          const prevZ = s.z + s.speed;
          const prevScale = fov / prevZ;
          const px = cx + s.x * prevScale;
          const py = cy + s.y * prevScale;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(sx, sy);
          ctx.strokeStyle = ctx.fillStyle;
          ctx.lineWidth = radius * 0.7;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ display: "block" }}
    />
  );
});

StarfieldBackground.displayName = "StarfieldBackground";
export default StarfieldBackground;
