import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import draePhoto from "@/assets/drae-about.png";

const stats = [
  { number: "15", suffix: "+", label: "Workflows Built" },
  { number: "6", suffix: "+", label: "Tools Mastered" },
  { number: "24", suffix: "/7", label: "Systems Running" },
];

const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center pt-[120px] pb-20 overflow-hidden">
      <div className="container px-6 mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Column — Text */}
          <div className="relative order-2 lg:order-1">
            {/* Vertical watermark */}
            <div
              className="hidden lg:block absolute -left-8 top-0 bottom-0 font-display text-[clamp(120px,15vw,200px)] leading-none text-foreground/[0.05] select-none pointer-events-none"
              style={{ writingMode: "vertical-lr" }}
            >
              DRAE
            </div>

            <div className="lg:pl-10">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center px-4 py-2 mb-8 text-xs font-semibold rounded-full bg-[hsl(var(--primary)/0.08)] text-primary border border-[hsl(var(--primary)/0.2)] uppercase tracking-[1.5px]">
                  <span className="relative flex h-2 w-2 mr-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  Available for Projects
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-heading font-bold uppercase text-[clamp(44px,5vw,72px)] leading-[0.95] tracking-[-1px] mb-6"
              >
                I build things<br />
                <span className="text-primary">that work while you sleep.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-[15px] text-muted-foreground leading-relaxed max-w-[440px] mb-8"
              >
                AI automation workflows. Lead gen systems. Voice agents. All on autopilot.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-wrap gap-4 mb-12"
              >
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
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="border-t border-[hsl(var(--foreground)/0.08)] pt-8"
              >
                <div className="flex gap-10">
                  {stats.map((stat) => (
                    <div key={stat.label}>
                      <div className="font-display text-[40px] leading-none text-foreground">
                        {stat.number}<span className="text-primary">{stat.suffix}</span>
                      </div>
                      <div className="text-[11px] uppercase tracking-[1.5px] text-muted-foreground mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column — Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            {/* Decorative letter behind */}
            <div className="absolute bottom-0 right-0 font-display text-[280px] leading-none text-foreground/[0.03] select-none pointer-events-none">
              D
            </div>

            <div className="relative">
              <img
                src={draePhoto}
                alt="Drae Cabatit — AI Automation Specialist"
                className="relative z-10 w-[60%] mx-auto lg:w-[85%] lg:max-w-[480px] object-cover rounded-2xl"
                loading="lazy"
              />

              {/* Info overlay */}
              <div className="absolute bottom-8 right-4 lg:right-0 z-20 bg-card/90 backdrop-blur-sm px-5 py-3 rounded-xl border border-border shadow-sm">
                <div className="text-[11px] uppercase tracking-[1.5px] text-muted-foreground mb-0.5">Specialization</div>
                <div className="text-sm font-semibold text-foreground">AI Automation</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
