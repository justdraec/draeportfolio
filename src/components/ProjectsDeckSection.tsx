import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useNavigate } from "react-router-dom";
import { projectShowcases } from "@/data/projectShowcase";

/** Scroll distance (in viewport heights) that moves the drum on by one card. */
const STEP_VH = 0.4;

/**
 * Where a card sits for its distance `d` from the current scroll position (in cards):
 *  d > 0  waiting: tipped back into a thin stack above the current card
 *  d = 0  current: upright in the middle
 *  d < 0  passed: tips forward toward you and drops out the bottom
 * Every card keeps the same size; only the 3D tilt and position change.
 */
const cardTransform = (d: number, h: number) => {
  if (d >= 0) {
    const near = Math.min(d, 1);
    const far = Math.max(d - 1, 0);
    const y = -near * h * 0.44 - far * h * 0.07;
    const z = -near * 380 - far * 110;
    const tilt = near * 66 + far * 4;
    return { transform: `translate3d(0, ${y}px, ${z}px) rotateX(${tilt}deg)`, opacity: 1 };
  }
  const past = Math.min(-d, 1.6);
  const y = past * h * 0.95;
  const z = past * 160;
  const tilt = -past * 58;
  return { transform: `translate3d(0, ${y}px, ${z}px) rotateX(${tilt}deg)`, opacity: Math.max(0, 1 - Math.max(-d - 0.9, 0) * 1.6) };
};

/**
 * Projects as a scroll drum (pin 145311525471489090). The section pins in place while you scroll;
 * each colour-coded card tips forward and drops away as the next one stands up from the stack
 * behind it. Clicking a card opens its own page at /projects/:key.
 */
const ProjectsDeckSection = () => {
  const navigate = useNavigate();
  const count = projectShowcases.length;
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const sec = sectionRef.current;
      if (!sec) return;
      const step = window.innerHeight * STEP_VH;
      const top = sec.getBoundingClientRect().top;
      // While the section scrolls into view, Apps is still tipped back in the stack (-1) and
      // flips upright as the section reaches the top, the same move every later card makes.
      const progress =
        top > 0 ? -Math.min(1, top / window.innerHeight) : Math.min(count - 1, -top / step);
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const { transform, opacity } = cardTransform(i - progress, el.offsetHeight);
        el.style.transform = transform;
        el.style.opacity = String(opacity);
      });
      setActive(Math.max(0, Math.round(progress)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [count]);

  const current = projectShowcases[active];

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative bg-white text-black"
      style={{ height: `calc(${(count - 1) * STEP_VH * 100}vh + 100vh)` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col items-center px-4 sm:px-8 pt-16 md:pt-20">
        <h2
          className="relative z-[200] font-display uppercase text-black tracking-[-0.03em] leading-none text-center"
          style={{ fontSize: "clamp(44px, 7.2vw, 94px)" }}
        >
          PROJECTS
        </h2>
        <div className="relative z-[200] mt-3 h-12 text-center" aria-live="polite">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
            {current.number} / 0{count} · {current.eyebrow}
          </p>
          <div className="mt-2 flex justify-center gap-1.5" aria-hidden="true">
            {projectShowcases.map((p, i) => (
              <span
                key={p.key}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{ width: i === active ? 22 : 6, background: i === active ? p.color : "#d4d4d8" }}
              />
            ))}
          </div>
        </div>

        <div className="drum-scene">
          {projectShowcases.map((project, i) => (
            <button
              key={project.key}
              ref={(el) => (cardRefs.current[i] = el)}
              type="button"
              data-active={i === active ? "true" : undefined}
              aria-label={`Open ${project.title} projects`}
              onClick={() => navigate(`/projects/${project.key}`)}
              className="drum-card focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-black/40"
              style={{ background: project.color, color: project.ink, zIndex: 100 - i } as CSSProperties}
            >
              <span aria-hidden="true" className="drum-card-bg" style={{ backgroundImage: `url("${project.cover}")` }} />
              <span className="relative h-full grid grid-rows-[auto_1fr_auto] p-5 sm:p-8">
                <span className="flex justify-between font-mono text-[11px] uppercase tracking-[0.1em] opacity-80">
                  <span>
                    {project.number} / 0{count}
                  </span>
                  <span>{project.shots.length} samples</span>
                </span>
                {/* Title sits dead centre so it reads at a glance. */}
                <span
                  className="self-center justify-self-center text-center font-display uppercase leading-[0.9]"
                  // Long words like AUTOMATIONS shrink to fit the card's width (cqw = card width).
                  style={{ fontSize: `min(108px, ${(105 / project.title.length).toFixed(2)}cqw)` }}
                >
                  {project.title}
                </span>
                <span className="justify-self-center">
                  <span className="drum-card-open inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em]">
                    Open project →
                  </span>
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsDeckSection;
