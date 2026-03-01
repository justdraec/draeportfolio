import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";
import draePhoto from "@/assets/drae-about.png";

const spring = { type: "spring" as const, stiffness: 80, damping: 20 };

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const opacityFade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  // Mouse-follow image effect (desktop only)
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let currentX = 0, currentY = 0;
    let targetX = 0, targetY = 0;
    const hero = heroRef.current;
    if (!hero) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      targetX = e.clientX - rect.left - rect.width / 2;
      targetY = e.clientY - rect.top - rect.height / 2;
    };

    hero.addEventListener("mousemove", handleMouseMove);

    let rafId: number;
    const animate = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      if (imageRef.current) {
        imageRef.current.style.transform = `translate(calc(-50% + ${currentX * 0.3}px), calc(-50% + ${currentY * 0.3}px))`;
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      hero.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} className="relative min-h-screen flex flex-col items-center justify-center pt-[100px] pb-20 overflow-hidden">
      {/* Small top label */}
      <motion.p
        initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ ...spring, delay: 0.1 }}
        style={{ opacity: opacityFade }}
        className="text-muted-foreground text-[11px] uppercase tracking-[0.3em] mb-10 z-[4]"
      >
        AI Automation Specialist — Since Y:2022
      </motion.p>

      {/* Hero container with mouse tracking */}
      <div ref={heroRef} className="relative w-full flex flex-col items-center">
        {/* Giant name text */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, filter: "blur(20px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ ...spring, delay: 0.3 }}
          className="relative z-[1] flex items-center justify-center px-[5%] select-none"
        >
          <h1
            className="font-display font-bold uppercase text-center leading-[0.85] tracking-[-2px] text-primary"
            style={{ fontSize: "clamp(96px, 18vw, 200px)" }}
          >
            DRAE<br />CABATIT
          </h1>
        </motion.div>

        {/* Portrait photo — centered over text, follows mouse */}
        <motion.img
          ref={imageRef}
          src={draePhoto}
          alt="Drae Cabatit — AI Automation Specialist"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...spring, delay: 0.5 }}
          className="absolute top-1/2 left-1/2 z-[10] rounded-full object-cover"
          style={{
            width: "clamp(180px, 20vw, 240px)",
            height: "clamp(180px, 20vw, 240px)",
            transform: "translate(-50%, -50%)",
            filter: "contrast(1.05) brightness(0.95)",
          }}
          loading="eager"
        />
      </div>

      {/* 4-pointed star */}
      <motion.div
        initial={{ opacity: 0, scale: 0, rotate: -90 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.9 }}
        className="relative z-[3] mt-8 text-primary text-[28px]"
      >
        ✦
      </motion.div>

      {/* Tagline + CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ ...spring, delay: 0.7 }}
        style={{ opacity: opacityFade }}
        className="relative z-[3] mt-6 flex flex-col items-center text-center px-6"
      >
        <p className="text-[15px] md:text-[17px] text-muted-foreground leading-[1.65] max-w-[560px] mb-10">
          I'm Drae — an AI automation specialist building intelligent workflows and agentic systems that transform manual processes into scalable operations.
        </p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.95 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <button
            onClick={() => scrollTo("#projects")}
            className="bg-primary text-primary-foreground px-9 py-3.5 rounded-full text-sm font-semibold uppercase tracking-[1px] hover:bg-[hsl(var(--orange-hover))] hover:-translate-y-1 hover:shadow-[0_12px_32px_hsl(var(--primary)/0.35)] active:scale-95 transition-all duration-300"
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

      {/* Scroll indicator — vertical line + text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        className="absolute bottom-8 flex flex-col items-center gap-3 z-[4]"
      >
        <div className="w-[2px] h-[40px] bg-primary scroll-line-bounce" />
        <span className="text-muted-foreground text-[10px] uppercase tracking-[0.3em]">
          Scroll
        </span>
      </motion.div>
    </section>
  );
};

export default HeroSection;
