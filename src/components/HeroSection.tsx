import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";
import draePhoto from "@/assets/drae-about.png";

const StarSVG = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="text-primary">
    <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
  </svg>
);

const spring = { type: "spring" as const, stiffness: 80, damping: 20 };

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const section = sectionRef.current;
    const img = imgRef.current;
    if (!section || !img) return;

    let curX = 0, curY = 0, tgtX = 0, tgtY = 0;

    const onMove = (e: MouseEvent) => {
      const r = section.getBoundingClientRect();
      tgtX = e.clientX - r.left - r.width / 2;
      tgtY = e.clientY - r.top - r.height / 2;
    };
    section.addEventListener("mousemove", onMove);

    let raf: number;
    const tick = () => {
      curX += (tgtX - curX) * 0.07;
      curY += (tgtY - curY) * 0.07;
      if (img) {
        img.style.transform = `translateX(${curX * 0.025}px) translateY(${curY * 0.025}px)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      section.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center pt-[100px] pb-20 overflow-hidden"
    >
      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ ...spring, delay: 0.1 }}
        style={{ opacity: opacityFade }}
        className="text-muted-foreground text-xs md:text-sm uppercase tracking-[3px] mb-8 z-[10]"
      >
        Building Agentic AI Since — Y:2025
      </motion.p>

      {/*
        ── LAYER ARCHITECTURE ──────────────────────────────────────────────
        z-[1]  Text "AUTOMATION SPECIALIST"  ← sits BEHIND the photo
        z-[3]  Photo (cutout PNG)            ← sits IN FRONT of text

        How it works: your PNG already has a transparent background.
        Where Drae's body is opaque → text is hidden behind him.
        Where the PNG is transparent (sides/edges) → text shows through.
        This is exactly the cactus effect. No blend layer needed.
        ────────────────────────────────────────────────────────────────────
      */}
      <div
        className="relative w-full flex justify-center items-center"
        style={{ minHeight: "clamp(300px, 50vw, 520px)" }}
      >

        {/* ── LAYER 1: Text — BEHIND the photo ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, filter: "blur(20px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ ...spring, delay: 0.3 }}
          style={{ y: textY }}
          className="absolute inset-0 flex items-center justify-center z-[1] pointer-events-none select-none px-[5%]"
        >
          <h1
            className="font-display font-bold uppercase text-center leading-[0.85] tracking-[-2px]"
            style={{ fontSize: "clamp(110px, 22vw, 240px)" }}
          >
            <span className="text-primary">AUTOMATION</span>
            <br />
            <span className="text-white">SPECIALIST</span>
          </h1>
        </motion.div>

        {/* ── LAYER 2: Photo cutout — IN FRONT of text ── */}
        {/*
          z-[3] puts the photo above the text at z-[1].
          The PNG transparent background means text peeks through
          wherever Drae's body doesn't cover it — cactus effect ✓
        */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...spring, delay: 0.5 }}
          style={{ y: photoY }}
          className="relative z-[3] flex justify-center"
        >
          <div ref={imgRef} className="relative">
            <img
              src={draePhoto}
              alt="Drae Cabatit — AI Automation Specialist"
              className="h-[300px] md:h-[380px] lg:h-[440px] w-auto object-contain"
              style={{
                filter: "contrast(1.05) brightness(0.95)",
                // NO clipPath — let the PNG's natural transparent edges do the work
              }}
              loading="eager"
            />
          </div>
        </motion.div>

      </div>

      {/* Sparkle star */}
      <motion.div
        initial={{ opacity: 0, scale: 0, rotate: -90 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.9 }}
        className="relative z-[10] mt-6 sparkle-star"
      >
        <StarSVG />
      </motion.div>

      {/* Content below photo */}
      <motion.div
        initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ ...spring, delay: 0.7 }}
        style={{ opacity: opacityFade }}
        className="relative z-[10] mt-6 flex flex-col items-center text-center px-6"
      >
        <p className="text-[15px] md:text-[17px] text-muted-foreground leading-[1.65] max-w-[560px] mb-10">
          I'm Drae Cabatit - an AI automation specialist building intelligent workflows and agentic systems that
          transform manual processes into scalable operations.
        </p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.95 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <button
            onClick={() => scrollTo("#projects")}
            className="bg-primary text-primary-foreground px-9 py-3.5 rounded-full text-sm font-semibold uppercase tracking-[1px] hover:brightness-90 hover:-translate-y-1 hover:shadow-[0_12px_32px_hsl(var(--primary)/0.35)] active:scale-95 transition-all duration-300"
          >
            See My Work
          </button>
          <button
            onClick={() => scrollTo("#contact")}
            className="px-9 py-3.5 rounded-full text-sm font-semibold uppercase tracking-[1px] border-2 border-border text-foreground bg-transparent hover:bg-foreground hover:text-background hover:border-foreground hover:-translate-y-1 active:scale-95 transition-all duration-300"
          >
            Get In Touch
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1.4, duration: 0.5 },
          y: { delay: 1.6, duration: 1.5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-8 text-muted-foreground text-xs uppercase tracking-[3px] z-[10]"
      >
        Scroll
      </motion.div>
    </section>
  );
};

export default HeroSection;
