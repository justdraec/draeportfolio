import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ShowcaseStripSection from "@/components/ShowcaseStripSection";
import ProofStatsSection from "@/components/ProofStatsSection";
import AboutSection from "@/components/AboutSection";
import ServicesSheetSection from "@/components/ServicesSheetSection";
import ProjectsDeckSection from "@/components/ProjectsDeckSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ProjectBurstPage from "@/components/ProjectBurstPage";
import { findProjectShowcase } from "@/data/projectShowcase";
import { useEffect, useRef } from "react";
import { useLocation, useParams } from "react-router-dom";

/**
 * A link like drae.pro/#contact has to land on Contact even though images and
 * animated sections keep changing the page height while it loads. Re-aim a few
 * times, and stop as soon as the visitor scrolls on their own.
 */
const useLandOnHash = (hash: string, enabled: boolean) => {
  useEffect(() => {
    if (!enabled || !hash || hash.length < 2) return;
    let target: Element | null = null;
    try {
      target = document.querySelector(hash);
    } catch {
      return; // not a valid selector, e.g. "#1"
    }
    if (!target) return;

    let cancelled = false;
    const aim = () => {
      if (!cancelled) target?.scrollIntoView({ block: "start" });
    };
    const stop = () => {
      cancelled = true;
    };
    const timers = [0, 150, 600, 1500, 3000].map((ms) => window.setTimeout(aim, ms));
    window.addEventListener("load", aim);
    const userEvents = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    userEvents.forEach((ev) => window.addEventListener(ev, stop, { passive: true, once: true }));
    return () => {
      timers.forEach(window.clearTimeout);
      window.removeEventListener("load", aim);
      userEvents.forEach((ev) => window.removeEventListener(ev, stop));
    };
    // Only on first arrival: later hash changes come from in-page links that scroll themselves.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
};

const Index = () => {
  // /projects/:key opens that project's page on top; the home page stays mounted underneath.
  const { key } = useParams();
  const openProject = findProjectShowcase(key);
  const { hash } = useLocation();
  useLandOnHash(hash, !openProject);

  // While a project page is open, the home page underneath can't take focus or clicks.
  const homeRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const home = homeRef.current;
    if (!home) return;
    if (openProject) home.setAttribute("inert", "");
    else home.removeAttribute("inert");
  }, [openProject]);

  return (
    <div className="min-h-screen bg-white text-black relative overflow-x-clip">
      <div ref={homeRef}>
        <Navigation />
        <main>
          <HeroSection />
          <ProofStatsSection />
          <ShowcaseStripSection />
          <AboutSection />
          <ServicesSheetSection />
          <ProjectsDeckSection />

          {/* Pitch-black rounded-top wrapper behind Contact & white rounded-top Footer */}
          <div className="bg-black rounded-t-[28px] md:rounded-t-[38px]">
            <ContactSection />
            <Footer />
          </div>
        </main>
      </div>

      {openProject && <ProjectBurstPage key={openProject.key} project={openProject} />}
    </div>
  );
};

export default Index;
