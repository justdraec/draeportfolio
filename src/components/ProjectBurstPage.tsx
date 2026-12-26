import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import type { ProjectShowcase } from "@/data/projectShowcase";
import { phoneDemo, tabletDemo } from "@/data/appDemo";
import { graphicsSlides, solidOn } from "@/data/graphicsStory";
import AppEvolveHero from "@/components/AppEvolveHero";
import GraphicsHero from "@/components/GraphicsHero";
import MilestoneTimeline from "@/components/MilestoneTimeline";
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
 * image to swap it into the centre; videos play once they're in the centre. Apps opens with the
 * app evolving on one device instead, and Graphics with a deck of slides.
 */
const ProjectBurstPage = ({ project }: { project: ProjectShowcase }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const phone = useMediaQuery("(max-width: 767px)");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const { w: vw, h: vh } = useViewport();
  const slots = phone ? SLOTS_PHONE : SLOTS_DESKTOP;
  const all = project.shots;
  // Apps opens with the evolving device and Graphics with its slides, so they have no collage.
  const evolves = project.key === "apps";
  const slideDeck = project.key === "graphics";
  const ownOpening = evolves || slideDeck;
  const [slide, setSlide] = useState(0);
  const slideInk = slideDeck ? graphicsSlides[slide].ink : undefined;
  const shots = ownOpening ? [] : all.slice(0, slots.length);

  // order[slot] = index into all shots; order[0] is the big centre image. The grid below can
  // bring any shot into the centre, so the collage isn't limited to the first ten.
  const [order, setOrder] = useState(() => shots.map((_, i) => i));
  const scrollerRef = useRef<HTMLDivElement>(null);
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
    const samples = project.milestones?.flatMap((m) => m.shots) ?? project.shots;
    const description = `${project.title} work by Drae Cabatit: ${project.eyebrow}. ${samples.length} real samples.`;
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
      if (slot === 0) return prev;
      const next = [...prev];
      if (slot > 0) [next[0], next[slot]] = [next[slot], next[0]];
      else next[0] = shotIdx;
      return next;
    });
  };

  const seeAll = () =>
    document.getElementById("all-samples")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });

  const showFromGrid = (shotIdx: number) => {
    bringToCentre(shotIdx);
    scrollerRef.current?.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} projects`}
      ref={scrollerRef}
      className="fixed inset-0 z-[100] bg-black text-white overflow-y-auto overflow-x-hidden overscroll-contain"
    >
      <div className={`relative ${ownOpening ? "" : "h-[100svh] overflow-hidden"}`}>
      <div className={`absolute z-20 top-0 inset-x-0 flex justify-between items-start gap-4 px-5 sm:px-10 pt-5 sm:pt-6 pointer-events-none ${evolves ? "text-[#04241f]" : ""} ${slideDeck ? "gfx-fade" : ""}`} style={{ color: slideInk }}>
        <div className="pointer-events-auto">
          <h1 className="font-display uppercase leading-[0.95]" style={{ fontSize: ownOpening ? "clamp(22px, 2vw, 28px)" : "clamp(28px, 5vw, 64px)" }}>
            {project.title}
          </h1>
        </div>
        <button
          ref={backRef}
          type="button"
          onClick={close}
          className={`pointer-events-auto shrink-0 rounded-full px-4 sm:px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] focus-visible:outline-none focus-visible:ring-2 ${
            slideDeck ? "focus-visible:ring-current focus-visible:ring-offset-2" :
            evolves ? "bg-[#04241f] text-white focus-visible:ring-white" : "bg-white text-black focus-visible:ring-[#2EE59D]"
          }`}
          style={slideDeck ? solidOn(graphicsSlides[slide]) : undefined}
        >
          ← All projects
        </button>
      </div>

      {evolves && (
        <AppEvolveHero
          key={phone ? "phone" : "tablet"}
          demo={phone ? phoneDemo : tabletDemo}
          device={phone ? "phone" : "tablet"}
          reduceMotion={reduceMotion}
          onSeeStory={seeAll}
        />
      )}

      {slideDeck && (
        <GraphicsHero
          slides={graphicsSlides}
          current={slide}
          onChange={setSlide}
          reduceMotion={reduceMotion}
          onSeeStory={seeAll}
        />
      )}

      {order.map((k, slot) => {
        const shot = all[k];
        const isCentre = slot === 0;
        const { width, height, transform } = placement(slot);
        return (
          <figure
            key={k}
            ref={(el) => (figureRefs.current[k] = el)}
            className={`burst-shot group ${isCentre ? "z-10 cursor-default" : "z-[5] cursor-zoom-in"} ${settled ? "burst-shot-settled" : ""}`}
            style={{ width, height, marginLeft: -width / 2, marginTop: -height / 2, transform }}
            onClick={() => bringToCentre(k)}
          >
            {isCentre && shot.youtubeId ? (
              <iframe
                key={shot.youtubeId}
                src={`https://www.youtube-nocookie.com/embed/${shot.youtubeId}?autoplay=1&mute=1&playsinline=1&rel=0`}
                title={shot.caption}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="w-full h-full bg-black border-0"
              />
            ) : isCentre && shot.videoSrc ? (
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
        {!ownOpening && all.length > shots.length && (
          <a
            href="#all-samples"
            onClick={(e) => {
              e.preventDefault();
              seeAll();
            }}
            className="absolute z-20 bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/10 backdrop-blur px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EE59D]"
          >
            All {all.length} samples ↓
          </a>
        )}
      </div>

      {project.milestones ? (
        <MilestoneTimeline
          milestones={project.milestones}
          title={project.title}
          heading={slideDeck ? "How it came together" : undefined}
          theme={slideDeck ? project : undefined}
        />
      ) : (
      <section id="all-samples" aria-label={`All ${project.title} samples`} className="px-5 sm:px-10 pt-14 pb-20">
        <h2 className="font-display uppercase text-[28px] sm:text-[40px] leading-none">
          All {all.length} samples
        </h2>
        <ul className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {all.map((shot, k) => (
            <li key={k}>
              <button
                type="button"
                onClick={() => showFromGrid(k)}
                className="group block w-full text-left rounded-xl overflow-hidden bg-[#111] border border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EE59D]"
              >
                <span className="relative block aspect-[4/5]">
                  <img
                    src={shot.src}
                    alt=""
                    loading="lazy"
                    width={400}
                    height={500}
                    className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  {(shot.videoSrc || shot.youtubeId) && (
                    <span className="absolute top-2 left-2 rounded-full bg-black/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em]">
                      ▶ {shot.youtubeId ? "Short" : "Video"}
                    </span>
                  )}
                </span>
                <span className="block px-2.5 py-2 text-[11.5px] leading-snug text-white/80">{shot.caption}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
      )}
    </div>
  );
};

export default ProjectBurstPage;
