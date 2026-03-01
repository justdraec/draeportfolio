import { motion } from "framer-motion";
import draePhoto from "@/assets/drae-about.png";

const StarSVG = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="text-primary">
    <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
  </svg>
);

const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-[100px] pb-20 overflow-hidden">
      {/* Small tagline above title */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-muted-foreground text-xs md:text-sm uppercase tracking-[3px] mb-8 z-[4]"
      >
        Building Agentic AI Since — Y:2024
      </motion.p>

      {/* Layered hero container */}
      <div className="relative w-full flex flex-col items-center">
        {/* Giant background text (z-1) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="absolute inset-0 flex items-center justify-center z-[1] pointer-events-none select-none px-[5%]"
        >
          <h1
            className="font-display font-bold uppercase text-center leading-[0.85] tracking-[-2px] text-primary"
            style={{ fontSize: "clamp(60px, 14vw, 200px)" }}
          >
            BUILDING<br />THE FUTURE
          </h1>
        </motion.div>

        {/* Photo cutout (z-2) — rounded/oval mask like the reference */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative z-[2] flex justify-center"
        >
          <div className="relative">
            <img
              src={draePhoto}
              alt="Drae Cabatit — AI Automation Specialist"
              className="h-[350px] md:h-[450px] lg:h-[520px] w-auto object-contain rounded-[40%_40%_35%_35%]"
              style={{
                filter: "contrast(1.05) brightness(0.95)",
                clipPath: "ellipse(45% 50% at 50% 50%)",
              }}
              loading="eager"
            />
          </div>
        </motion.div>
      </div>

      {/* Sparkle star */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.6 }}
        className="relative z-[3] mt-6 sparkle-star"
      >
        <StarSVG />
      </motion.div>

      {/* Content below photo (z-3) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="relative z-[3] mt-6 flex flex-col items-center text-center px-6"
      >
        <p className="text-[15px] md:text-[17px] text-muted-foreground leading-[1.65] max-w-[560px] mb-10">
          I'm Drae — an AI automation specialist building intelligent workflows and agentic systems that transform manual processes into scalable operations.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => scrollTo("#projects")}
            className="bg-primary text-primary-foreground px-9 py-3.5 rounded-full text-sm font-semibold uppercase tracking-[1px] hover:bg-[hsl(var(--neon-hover))] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_hsl(var(--primary)/0.3)] transition-all duration-300"
          >
            See My Work
          </button>
          <button
            onClick={() => scrollTo("#contact")}
            className="px-9 py-3.5 rounded-full text-sm font-semibold uppercase tracking-[1px] border-2 border-border text-foreground bg-transparent hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-300"
          >
            Get In Touch
          </button>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 text-muted-foreground text-xs uppercase tracking-[3px] z-[4]"
      >
        Scroll
      </motion.div>
    </section>
  );
};

export default HeroSection;
