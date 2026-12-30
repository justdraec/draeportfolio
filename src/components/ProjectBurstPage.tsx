import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import type { ProjectShowcase } from "@/data/projectShowcase";
import { phoneDemo, tabletDemo } from "@/data/appDemo";
import { graphicsSlides, solidOn } from "@/data/graphicsStory";
import { motionChapters, motionHits, motionInsights, motionLoops } from "@/data/motionStory";
import AppEvolveHero from "@/components/AppEvolveHero";
import AutomationsHero from "@/components/AutomationsHero";
import GraphicsHero from "@/components/GraphicsHero";
import MilestoneTimeline from "@/components/MilestoneTimeline";
import MotionChapters from "@/components/MotionChapters";
import MotionWallHero from "@/components/MotionWallHero";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const STORY_HEADINGS: Partial<Record<ProjectShowcase["key"], string>> = {
  automations: "What I built",
  graphics: "How it came together",
};

/**
 * A project's own page (/projects/:key), all in its card's colour. Each one opens in its own way:
 * Apps with the app evolving on one device, Automations with a ride along its workflows, Motion with
 * a moving wall of videos and Graphics with a deck of slides. The story of the work sits below.
 */
const ProjectBurstPage = ({ project }: { project: ProjectShowcase }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const phone = useMediaQuery("(max-width: 767px)");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const evolves = project.key === "apps";
  const rides = project.key === "automations";
  const wall = project.key === "motion";
  const slideDeck = project.key === "graphics";
  const [slide, setSlide] = useState(0);
  const scrollerRef = useRef<HTMLDivElement>(null);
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

  const seeAll = () =>
    document.getElementById("all-samples")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} projects`}
      ref={scrollerRef}
      className={`fixed inset-0 z-[100] overflow-y-auto overflow-x-hidden overscroll-contain ${wall ? "mreel-page" : "text-white"}`}
      style={{ backgroundColor: project.color }}
    >
      <div className="relative">
      <div className={`absolute z-20 top-0 inset-x-0 flex justify-between items-start gap-4 px-5 sm:px-10 pt-5 sm:pt-6 pointer-events-none ${evolves ? "text-[#04241f]" : ""} ${slideDeck ? "gfx-fade" : ""}`} style={{ color: slideDeck ? graphicsSlides[slide].ink : undefined }}>
        <div className="pointer-events-auto">
          <h1 className="font-display uppercase leading-[0.95]" style={{ fontSize: rides ? "clamp(18px, 2vw, 28px)" : "clamp(22px, 2vw, 28px)" }}>
            {project.title}
          </h1>
        </div>
        <button
          ref={backRef}
          type="button"
          onClick={close}
          className={`pointer-events-auto shrink-0 rounded-full px-4 sm:px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] focus-visible:outline-none focus-visible:ring-2 ${
            slideDeck
              ? "focus-visible:ring-current focus-visible:ring-offset-2"
              : evolves
                ? "bg-[#04241f] text-white focus-visible:ring-white"
                : wall
                  ? "bg-[#250802] text-white focus-visible:ring-white"
                  : "bg-white text-black focus-visible:ring-[#2EE59D]"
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

      {rides && <AutomationsHero color={project.color} reduceMotion={reduceMotion} onSeeStory={seeAll} />}

      {wall && <MotionWallHero loops={motionLoops} reduceMotion={reduceMotion} onWatch={seeAll} />}

      {slideDeck && (
        <GraphicsHero
          slides={graphicsSlides}
          current={slide}
          onChange={setSlide}
          reduceMotion={reduceMotion}
          onSeeStory={seeAll}
        />
      )}
      </div>

      {project.milestones && (
        <div className={rides ? "ride-story" : undefined}>
          <MilestoneTimeline
            milestones={project.milestones}
            title={project.title}
            heading={STORY_HEADINGS[project.key]}
            theme={project}
          />
        </div>
      )}
      {wall && <MotionChapters insights={motionInsights} hits={motionHits} chapters={motionChapters} />}
    </div>
  );
};

export default ProjectBurstPage;
