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
        className="relative z-[4] mb-8"
      >
        <div className="inline-flex items-center px-4 py-2 text-xs font-semibold rounded-full bg-[hsl(var(--primary)/0.08)] text-primary border border-[hsl(var(--primary)/0.2)] uppercase tracking-[1.5px]">
          <span className="relative flex h-2 w-2 mr-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Available for Projects
        </div>
      </motion.div>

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
            className="font-display font-bold uppercase text-center leading-[0.9] tracking-[-2px] text-primary opacity-20"
            style={{ fontSize: "clamp(48px, 12vw, 180px)" }}
          >
            BUILDING THE FUTURE OF WORK
          </h1>
        </motion.div>

        {/* Photo cutout (z-2) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative z-[2] flex justify-center"
        >
          <img
            src={draePhoto}
            alt="Drae Cabatit — AI Automation Specialist"
            className="h-[400px] md:h-[500px] lg:h-[600px] w-auto object-contain"
            style={{ mixBlendMode: "multiply", filter: "contrast(1.1) brightness(1.05)" }}
            loading="eager"
          />
        </motion.div>
      </div>

      {/* Content below photo (z-3) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="relative z-[3] mt-8 flex flex-col items-center text-center px-6"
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
