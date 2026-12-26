import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { automationFlows, STEP_COLOR, type AutomationFlow } from "@/data/automationsDemo";
import { StepGlyph } from "@/components/automationIcons";
import "@/components/automations-page.css";

const STEP_MS = 950;
const QUICK_MS = 330;
const RESULT_MS = 3600;
const RADIUS = 44;
const CARD_SPACE = 132;

const PILL =
  "inline-flex items-center justify-center min-h-[46px] rounded-full px-5 text-[14px] font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#6d3bf5]";

/** Dots between two steps, edge to edge. */
const dotsFor = (flow: AutomationFlow) =>
  flow.links.map(([from, to]) => {
    const a = flow.steps[from];
    const b = flow.steps[to];
    const length = Math.hypot(b.x - a.x, b.y - a.y);
    const gap = length - RADIUS * 2;
    const count = Math.max(2, Math.floor(gap / 15));
    const dots = Array.from({ length: count }, (_, i) => {
      const f = (RADIUS + ((i + 0.5) * gap) / count) / length;
      return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f };
    });
    return { from, to, dots };
  });

interface Props {
  color: string;
  reduceMotion: boolean;
  onSeeStory: () => void;
}

/** Rides along one job, step by step, then pulls back to show the whole workflow and its result. */
const AutomationsHero = ({ color, reduceMotion, onSeeStory }: Props) => {
  // step === path.length means the run is done and the whole workflow is in view.
  const [run, setRun] = useState({ flow: 0, step: reduceMotion ? automationFlows[0].path.length : 0 });
  const [paused, setPaused] = useState(reduceMotion);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const stageRef = useRef<HTMLDivElement>(null);

  const flow = automationFlows[run.flow];
  const { path, steps } = flow;
  const done = run.step >= path.length;
  const running = !paused && inView && pageVisible;
  const links = useMemo(() => dotsFor(flow), [flow]);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const measure = () => setSize({ w: stage.clientWidth, h: stage.clientHeight });
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  // Rest while the ride is off screen or the browser tab is hidden.
  useEffect(() => {
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined" && stageRef.current) {
      observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
      observer.observe(stageRef.current);
    }
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const hold = done ? RESULT_MS : steps[path[run.step]].says ? STEP_MS : QUICK_MS;
    const timer = setTimeout(
      () => setRun(done ? { flow: (run.flow + 1) % automationFlows.length, step: 0 } : { ...run, step: run.step + 1 }),
      hold,
    );
    return () => clearTimeout(timer);
  }, [running, done, run, path, steps]);

  const { w, h } = size;
  const near = Math.max(0.1, Math.min(w * 0.4, h * 0.42, 250) / (RADIUS * 2));
  const all = Object.values(steps);
  const left = Math.min(...all.map((s) => s.x)) - 60;
  const right = Math.max(...all.map((s) => s.x)) + 60;
  const top = Math.min(...all.map((s) => s.y)) - 64;
  const bottom = Math.max(...all.map((s) => s.y)) + 64;
  const mapHeight = Math.max(0, h - CARD_SPACE);
  const fit = Math.max(0.05, Math.min(w / (right - left), mapHeight / (bottom - top), 1.5));

  const here = steps[path[Math.min(run.step, path.length - 1)]];
  const zoom = done ? fit : near;
  const focus = done ? { x: (left + right) / 2, y: (top + bottom) / 2 } : here;
  const centreY = done ? mapHeight / 2 : h * 0.42;
  const camera = `translate(${w / 2 - focus.x * zoom}px, ${centreY - focus.y * zoom}px) scale(${zoom})`;

  // Quick steps keep the last thing said.
  const says = path.slice(0, run.step + 1).reverse().map((id) => steps[id].says).find(Boolean);
  const passed = (id: string) => path.includes(id) && path.indexOf(id) <= run.step;

  return (
    <div
      className="ride-hero relative min-h-[100svh] flex flex-col items-center overflow-hidden text-white px-[18px] pt-[84px] pb-8"
      style={{ background: color }}
    >
      <h2 className="ride-headline font-display uppercase text-center">The work does itself</h2>

      <div ref={stageRef} role="img" aria-label="Three of my automations running, one step at a time" className="ride-stage">
        <div key={flow.key} className="ride-run">
          <svg aria-hidden className="absolute inset-0 h-full w-full overflow-visible">
            <g className={`ride-camera ${done ? "is-done" : ""}`} style={{ transform: camera }}>
              {links.map(({ from, to, dots }) => {
                const lit = passed(from) && passed(to);
                return dots.map((dot, i) => (
                  <circle
                    key={`${from}-${to}-${i}`}
                    cx={dot.x}
                    cy={dot.y}
                    r={4}
                    className={`ride-dot ${lit ? "is-lit" : ""}`}
                    style={{ transitionDelay: lit ? `${(i / dots.length) * 300}ms` : undefined }}
                  />
                ));
              })}
              {Object.entries(steps).map(([id, s]) => (
                <g key={id} transform={`translate(${s.x} ${s.y})`}>
                  <g className={`ride-step ${passed(id) ? "is-lit" : ""} ${path.includes(id) ? "" : "is-side"}`}>
                    <rect
                      className="ride-tile"
                      x={-RADIUS}
                      y={-RADIUS}
                      width={RADIUS * 2}
                      height={RADIUS * 2}
                      rx={flow.shape === "circle" ? RADIUS : 22}
                      fill={STEP_COLOR[s.icon]}
                      stroke="#fff"
                    />
                    <StepGlyph icon={s.icon} size={48} at={-24} />
                    <g className="ride-check" transform="translate(32 -32)">
                      <circle r={15} fill="#0c8f53" stroke="#fff" strokeWidth={3} />
                      <path d="M-6 0l4 4 8-8" stroke="#fff" strokeWidth={3.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                  </g>
                </g>
              ))}
            </g>
          </svg>
          {!done && (
            <p key={says} className="ride-says font-display uppercase" style={{ top: h * 0.42 + near * RADIUS + 34 }}>
              {says}
            </p>
          )}
          {done && (
            <div className="ride-result">
              <span className="ride-result-icon" style={{ background: STEP_COLOR.booked }}>
                <StepGlyph icon={flow.result.icon} size={30} />
              </span>
              <span>
                <b>{flow.result.title}</b>
                <span>{flow.result.line}</span>
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="relative flex flex-wrap justify-center gap-2.5">
        <button type="button" onClick={onSeeStory} className={`${PILL} bg-white text-[#160a3d]`}>
          See what I built
        </button>
        <button type="button" onClick={() => setPaused((p) => !p)} className={`${PILL} min-w-[92px] border-2 border-white`}>
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </div>
  );
};

export default AutomationsHero;
