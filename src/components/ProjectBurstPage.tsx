import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import type { ProjectShowcase } from "@/data/projectShowcase";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/** Final slots as [centre-x %, centre-y %, width in vw]. Slot 0 is the big centre image. */
const SLOTS_DESKTOP: [number, number, number][] = [
  [50, 55, 50], [14, 38, 23], [86, 33, 22], [13, 78, 22], [87, 77, 22],
  [38, 19, 14], [62, 18, 14], [34, 93, 15], [66, 93, 14], [86, 6, 10],
];
const SLOTS_PHONE: [number, number, number][] = [
  [50, 46, 92], [24, 18, 44], [76, 17, 42], [24, 80, 44], [76, 81, 42],
  [50, 95, 36], [12, 47, 22], [88, 47, 22], [50, 70, 24], [50, 26, 24],
];

const useViewport = () => {
  const [size, setSize] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  useEffect(() => {
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return size;
};

/**
 * A project's own page (/projects/:key). A thin edge-on stack spins to face you, then bursts
 * into a full-screen collage (Webflow image-animation pin, first 5 s, spread wider). Click a side
 * image to swap it into the centre; videos play once they're in the centre.
 */
const ProjectBurstPage = ({ project }: { project: ProjectShowcase }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const phone = useMediaQuery("(max-width: 767px)");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const { w: vw, h: vh } = useViewport();
  const slots = phone ? SLOTS_PHONE : SLOTS_DESKTOP;
  const shots = project.shots.slice(0, slots.length);

  // order[slot] = shot index; order[0] is the big centre image.
  const [order, setOrder] = useState(() => shots.map((_, i) => i));
  const [settled, setSettled] = useState(reduceMotion);
  const figureRefs = useRef<(HTMLElement | null)[]>([]);
  const backRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    // Came from the home page: step back so its scroll position is kept. Opened directly: go home.
    if (location.key !== "default") navigate(-1);
    else navigate("/", { replace: true });
  };

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    backRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Each project page has its own title, description and address for search engines and shares.
  useEffect(() => {
    const meta = (selector: string) => document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(selector);
    const url = `https://drae.pro/projects/${project.key}`;
    const title = `${project.title} — ${project.eyebrow} | Drae Cabatit`;
    const description = `${project.title} work by Drae Cabatit: ${project.eyebrow}. ${project.shots.length} real samples.`;
    const edits: [HTMLMetaElement | HTMLLinkElement | null, "content" | "href", string][] = [
      [meta('meta[name="description"]'), "content", description],
      [meta('meta[property="og:title"]'), "content", title],
      [meta('meta[property="og:description"]'), "content", description],
      [meta('meta[property="og:url"]'), "content", url],
      [meta('link[rel="canonical"]'), "href", url],
    ];
    const prevTitle = document.title;
    const prev = edits.map(([el, attr]) => el?.getAttribute(attr) ?? null);
    document.title = title;
    edits.forEach(([el, attr, value]) => el?.setAttribute(attr, value));
    return () => {
      document.title = prevTitle;
      edits.forEach(([el, attr], i) => {
        if (el && prev[i] !== null) el.setAttribute(attr, prev[i] as string);
      });
    };
  }, [project]);

  const placement = (slot: number) => {
    const [cx, cy, wvw] = slots[slot];
    const width = (wvw / 100) * vw;
    const height = width * (slot === 0 ? 0.62 : 0.68);
    return {
      width,
      height,
      transform: `translate3d(${((cx - 50) / 100) * vw}px, ${((cy - 50) / 100) * vh}px, 0)`,
    };
  };

  // The burst plays once, on open.
  useLayoutEffect(() => {
    if (reduceMotion) return;
    const n = shots.length;
    const animations = figureRefs.current.map((el, k) => {
      if (!el?.animate) return null;
      const stackX = (k - n / 2) * 6;
      const final = placement(k).transform;
      return el.animate(
        [
          { transform: `perspective(1400px) translate3d(${stackX}px,0,${-k * 4}px) rotateY(82deg) scale(.42)`, opacity: 0 },
          { transform: `perspective(1400px) translate3d(${stackX}px,0,0) rotateY(78deg) scale(.42)`, opacity: 1, offset: 0.12 },
          { transform: `perspective(1400px) translate3d(${(k - n / 2) * 34}px,${k % 2 ? -10 : 10}px,0) rotateY(0deg) scale(.42)`, opacity: 1, offset: 0.45 },
          { transform: `perspective(1400px) ${final}`, opacity: 1 },
        ],
        { duration: 1500, delay: k * 35, easing: "cubic-bezier(.65,0,.35,1)", fill: "backwards" },
      );
    });
    const last = animations.filter(Boolean).at(-1);
    if (last) last.onfinish = () => setSettled(true);
    else setSettled(true);
    return () => animations.forEach((a) => a?.cancel());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const bringToCentre = (shotIdx: number) => {
    setOrder((prev) => {
      const slot = prev.indexOf(shotIdx);
      if (slot <= 0) return prev;
      const next = [...prev];
      [next[0], next[slot]] = [next[slot], next[0]];
      return next;
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} projects`}
      className="fixed inset-0 z-[100] bg-black text-white overflow-hidden"
    >
      <div className="absolute z-20 top-0 inset-x-0 flex justify-between items-start gap-4 px-5 sm:px-10 pt-5 sm:pt-6 pointer-events-none">
        <div className="pointer-events-auto">
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#2EE59D] max-w-[62vw]">
            {project.number} · {project.eyebrow}
          </p>
          <h1 className="font-display uppercase leading-[0.95] mt-1.5" style={{ fontSize: "clamp(28px, 5vw, 64px)" }}>
            {project.title}
          </h1>
        </div>
        <button
          ref={backRef}
          type="button"
          onClick={close}
          className="pointer-events-auto shrink-0 rounded-full bg-white text-black px-4 sm:px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EE59D]"
        >
          ← All projects
        </button>
      </div>

      {shots.map((shot, k) => {
        const slot = order.indexOf(k);
        const isCentre = slot === 0;
        const { width, height, transform } = placement(slot);
        return (
          <figure
            key={shot.src + k}
            ref={(el) => (figureRefs.current[k] = el)}
            className={`burst-shot group ${isCentre ? "z-10 cursor-default" : "z-[5] cursor-zoom-in"} ${settled ? "burst-shot-settled" : ""}`}
            style={{ width, height, marginLeft: -width / 2, marginTop: -height / 2, transform }}
            onClick={() => bringToCentre(k)}
          >
            {isCentre && shot.videoSrc ? (
              <video
                key={shot.videoSrc}
                src={shot.videoSrc}
                poster={shot.src}
                controls
                autoPlay
                muted
                playsInline
                className="w-full h-full object-contain bg-black"
              />
            ) : (
              <img
                src={shot.src}
                alt={shot.caption}
                className={`w-full h-full ${isCentre ? "object-contain bg-[#0b0b0c]" : "object-cover object-top"}`}
              />
            )}
            {!isCentre && (
              <button
                type="button"
                aria-label={`Show ${shot.caption}`}
                className="absolute inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2EE59D]"
              />
            )}
            <figcaption
              className={`pointer-events-none absolute inset-x-0 bottom-0 px-3 py-2.5 text-[11px] bg-gradient-to-t from-black/85 to-transparent transition-opacity ${
                isCentre ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              }`}
            >
              {shot.caption}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
};

export default ProjectBurstPage;
