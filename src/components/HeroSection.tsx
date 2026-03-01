import { motion } from "framer-motion";
import draePhoto from "@/assets/drae-about.png";

const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-[100px] pb-20 overflow-hidden">
      {/* Available badge */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-[5] mb-8"
      >
        <div className="inline-flex items-center px-4 py-2 text-xs font-semibold rounded-full bg-[hsl(var(--primary)/0.08)] text-primary border border-[hsl(var(--primary)/0.2)] uppercase tracking-[1.5px]">
          <span className="relative flex h-2 w-2 mr-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Available for Projects
        </div>
      </motion.div>

      {/* Layered interlocking composition */}
      <div className="relative w-full flex items-center justify-center" style={{ height: "clamp(450px, 60vh, 650px)" }}>

        {/* "Building" companion text — upper-left */}
        <motion.span
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="absolute z-[4] font-sans font-normal italic text-foreground"
          style={{
            fontSize: "clamp(14px, 1.8vw, 22px)",
            top: "calc(50% - 40% - clamp(28px, 4vw, 50px))",
            left: "50%",
            transform: "translateX(calc(-1 * clamp(27.5px, 5vw, 80px) - clamp(60px, 8vw, 120px)))",
          }}
        >
          Building
        </motion.span>

        {/* Arrow + AI Automation Specialist callout — below "Building" */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="absolute z-[4] hidden sm:flex flex-col items-start text-foreground"
          style={{
            top: "calc(50% - 40% - clamp(0px, 1vw, 10px))",
            left: "50%",
            transform: "translateX(calc(-1 * clamp(27.5px, 5vw, 80px) - clamp(100px, 12vw, 180px)))",
          }}
        >
          <span className="text-foreground leading-none mb-1" style={{ fontSize: "clamp(18px, 2vw, 24px)" }}>↙</span>
          <span
            className="font-sans font-normal text-foreground leading-tight"
            style={{ fontSize: "clamp(12px, 1.4vw, 16px)" }}
          >
            AI Automation<br />Specialist
          </span>
        </motion.div>

        {/* Layer 1 — Solid AUTOMATION text (behind photo) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          aria-hidden="true"
          className="absolute z-[1] pointer-events-none select-none whitespace-nowrap font-display font-bold uppercase text-primary"
          style={{
            fontSize: "clamp(55px, 10vw, 160px)",
            lineHeight: 1,
            letterSpacing: "2px",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -40%)",
          }}
        >
          AUTOMATION
        </motion.div>

        {/* Layer 2 — Photo (middle) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative z-[2] flex justify-center"
        >
          <img
            src={draePhoto}
            alt="Drae Cabatit — AI Automation Specialist"
            className="w-auto object-contain"
            style={{
              height: "clamp(400px, 55vh, 600px)",
              mixBlendMode: "multiply",
              filter: "contrast(1.05) brightness(1.02)",
            }}
            loading="eager"
          />
        </motion.div>

        {/* Layer 3 — Outline AUTOMATION text (in front of photo) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          aria-hidden="true"
          className="absolute z-[3] pointer-events-none select-none whitespace-nowrap font-display font-bold uppercase"
          style={{
            fontSize: "clamp(55px, 10vw, 160px)",
            lineHeight: 1,
            letterSpacing: "2px",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -40%)",
            color: "transparent",
            WebkitTextStroke: "2px hsla(var(--primary) / 0.65)",
          }}
        >
          AUTOMATION
        </motion.div>

        {/* "Workflows" companion text — bottom-right */}
        <motion.span
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="absolute z-[4] font-sans font-medium text-foreground"
          style={{
            fontSize: "clamp(13px, 1.6vw, 20px)",
            bottom: "calc(50% - 60% + clamp(20px, 3vw, 40px))",
            left: "50%",
            transform: "translateX(clamp(27.5px, 5vw, 80px) + clamp(20px, 3vw, 50px))",
          }}
        >
          Workflows
        </motion.span>
      </div>

      {/* Content below composition */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="relative z-[5] mt-8 flex flex-col items-center text-center px-6"
      >
        <h2 className="font-heading font-semibold uppercase text-lg md:text-xl lg:text-2xl tracking-[1px] text-foreground mb-4 max-w-[700px]">
          Building the Future of Work: Agentic AI for Modern Operations
        </h2>
        <p className="text-[15px] text-muted-foreground leading-[1.65] max-w-[560px] mb-8">
          I design and deploy autonomous systems that transform manual processes into intelligent, scalable workflows.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => scrollTo("#projects")}
            className="bg-primary text-primary-foreground px-9 py-3.5 rounded-lg text-sm font-semibold uppercase tracking-[1px] border-2 border-primary hover:bg-[hsl(var(--orange-hover))] hover:border-[hsl(var(--orange-hover))] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_hsl(var(--primary)/0.3)] transition-all duration-300"
          >
            See My Work
          </button>
          <button
            onClick={() => scrollTo("#contact")}
            className="px-9 py-3.5 rounded-lg text-sm font-semibold uppercase tracking-[1px] border-2 border-border text-foreground bg-transparent hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-300"
          >
            Get In Touch
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
