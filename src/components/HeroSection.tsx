import { motion } from "framer-motion";
import draePhoto from "@/assets/drae-about.png";

const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const textStyles = {
    fontFamily: "'Bebas Neue', 'Oswald', sans-serif",
    fontWeight: 700,
    fontSize: "clamp(55px, 10vw, 160px)",
    lineHeight: 1,
    letterSpacing: "2px",
    textTransform: "uppercase" as const,
    whiteSpace: "nowrap" as const,
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -40%)",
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

      {/* Interlocking composition container */}
      <div className="relative w-full flex items-center justify-center" style={{ height: "clamp(450px, 60vh, 650px)" }}>

        {/* Element A — "Building" companion text, upper-left near "A" in AUTOMATION */}
        <motion.span
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="absolute z-[4] pointer-events-none select-none"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 400,
            fontStyle: "italic",
            fontSize: "clamp(14px, 1.8vw, 22px)",
            color: "hsl(var(--dark))",
            top: "20%",
            right: "56%",
          }}
        >
          Building
        </motion.span>

        {/* Element D — Arrow + "AI Automation Specialist" callout */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="absolute z-[4] flex-col items-start pointer-events-none select-none hidden min-[480px]:flex"
          style={{
            top: "28%",
            right: "60%",
          }}
        >
          <span style={{ fontSize: "clamp(18px, 2vw, 24px)", color: "hsl(var(--dark))", lineHeight: 1 }}>↙</span>
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 400,
              fontSize: "clamp(12px, 1.4vw, 16px)",
              color: "hsl(var(--dark))",
              lineHeight: 1.3,
              marginTop: "2px",
            }}
          >
            AI Automation<br />Specialist
          </span>
        </motion.div>

        {/* Layer 1 — Solid AUTOMATION (z-1, behind photo) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          aria-hidden="true"
          className="absolute pointer-events-none select-none"
          style={{
            ...textStyles,
            zIndex: 1,
            color: "hsl(var(--primary))",
          }}
        >
          AUTOMATION
        </motion.div>

        {/* Layer 2 — Photo (z-2, middle) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="absolute flex justify-center"
          style={{
            zIndex: 2,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -45%)",
          }}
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

        {/* Layer 3 — Outline AUTOMATION (z-3, in front of photo) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          aria-hidden="true"
          className="absolute pointer-events-none select-none"
          style={{
            ...textStyles,
            zIndex: 3,
            color: "transparent",
            WebkitTextStroke: "2px hsla(var(--primary) / 0.65)",
          }}
        >
          AUTOMATION
        </motion.div>

        {/* Element C — "Workflows" companion text, bottom-right after AUTOMATION */}
        <motion.span
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="absolute z-[4] pointer-events-none select-none"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 500,
            fontSize: "clamp(13px, 1.6vw, 20px)",
            color: "hsl(var(--dark))",
            bottom: "22%",
            left: "56%",
          }}
        >
          Workflows
        </motion.span>
      </div>

      {/* Element F — Content below */}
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
