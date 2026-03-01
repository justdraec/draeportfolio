import { motion } from "framer-motion";

import draePhoto from "@/assets/drae-about.png";

const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // Shared base styles for BOTH text layers — must be pixel-perfect identical
  const automationBase: React.CSSProperties = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -40%)",
    fontFamily: "'Bebas Neue', 'Oswald', sans-serif",
    fontWeight: 700,
    fontSize: "clamp(55px, 10vw, 160px)",
    lineHeight: 1,
    letterSpacing: "2px",
    textTransform: "uppercase",
    whiteSpace: "nowrap",
    pointerEvents: "none",
    userSelect: "none",
  };

  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: "100px",
        paddingBottom: "80px",
        overflow: "hidden",
      }}
    >
      {/* ── AVAILABLE BADGE — always on top ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ position: "relative", zIndex: 6, marginBottom: "24px" }}
      >
        <div className="inline-flex items-center px-4 py-2 text-xs font-semibold rounded-full bg-[hsl(var(--primary)/0.08)] text-primary border border-[hsl(var(--primary)/0.2)] uppercase tracking-[1.5px]">
          <span className="relative flex h-2 w-2 mr-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Available for Projects
        </div>
      </motion.div>

      {/* ════════════════════════════════════════════════
          VISUAL COMPOSITION
          Three-layer interlock + magazine typography
          ════════════════════════════════════════════════ */}
      <div
        style={{
          position: "relative",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "clamp(420px, 62vh, 660px)",
        }}
      >

        {/* ─────────────────────────────────────
            LAYER 1 — Solid fill text (z:1)
            Sits BEHIND the photo
            ───────────────────────────────────── */}
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          style={{
            ...automationBase,
            zIndex: 1,
            color: "#E84A1C",
          }}
        >
          AUTOMATION
        </motion.span>

        {/* ─────────────────────────────────────
            LAYER 2 — Photo cutout (z:2)
            Sandwiched between the two text layers
            ───────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            position: "relative",
            zIndex: 2,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <img
            src={draePhoto}
            alt="Drae Cabatit — AI Automation Specialist"
            style={{
              height: "clamp(400px, 55vh, 600px)",
              width: "auto",
              objectFit: "contain",
              mixBlendMode: "multiply",
            }}
            loading="eager"
          />
        </motion.div>

        {/* ─────────────────────────────────────
            LAYER 3 — Outline stroke text (z:3)
            Sits IN FRONT of the photo
            ───────────────────────────────────── */}
        <motion.span
          aria-label="Automation"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          style={{
            ...automationBase,
            zIndex: 3,
            color: "transparent",
            WebkitTextStroke: "2px rgba(232, 74, 28, 0.65)",
          }}
        >
          AUTOMATION
        </motion.span>

        {/* ─────────────────────────────────────
            LAYER 4 — Companion typography (z:4)
            "Building" · "Workflows" · Arrow callout
            ───────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 4,
            pointerEvents: "none",
            userSelect: "none",
          }}
        >

          {/* ── "Building" — upper-left ── */}
          <div
            style={{
              position: "absolute",
              top: "calc(50% - 40% - clamp(55px, 10vw, 160px) / 2 - 8px)",
              left: "calc(50% - clamp(200px, 22vw, 400px))",
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 400,
              fontStyle: "italic",
              fontSize: "clamp(13px, 1.8vw, 22px)",
              color: "#1A1A1A",
              lineHeight: 1.2,
              letterSpacing: "0.3px",
            }}
          >
            Building
          </div>

          {/* ── Curved arrow + "AI Automation Specialist" callout ── */}
          <div
            className="editorial-callout"
            style={{
              position: "absolute",
              top: "calc(50% - 40% - clamp(55px, 10vw, 160px) / 2 + 30px)",
              left: "calc(50% - clamp(240px, 26vw, 460px))",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "4px",
            }}
          >
            <svg
              width="44"
              height="40"
              viewBox="0 0 44 40"
              fill="none"
              style={{ alignSelf: "flex-end", marginRight: "8px" }}
            >
              <path
                d="M40 5 C34 3, 14 10, 8 30"
                stroke="#1A1A1A"
                strokeWidth="1.4"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M8 30 L3 24 M8 30 L14 27"
                stroke="#1A1A1A"
                strokeWidth="1.4"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <div
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 400,
                fontSize: "clamp(11px, 1.35vw, 15px)",
                color: "#1A1A1A",
                lineHeight: 1.45,
              }}
            >
              AI Automation
              <br />
              Specialist
            </div>
          </div>

          {/* ── "Workflows" — bottom-right ── */}
          <div
            style={{
              position: "absolute",
              top: "calc(50% - 40% + clamp(55px, 10vw, 160px) / 2 + 4px)",
              left: "calc(50% + clamp(160px, 18vw, 320px))",
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 500,
              fontSize: "clamp(12px, 1.6vw, 20px)",
              color: "#1A1A1A",
              lineHeight: 1.2,
              letterSpacing: "0.2px",
            }}
          >
            Workflows
          </div>

        </motion.div>
      </div>

      {/* ── Content below (z:5) — Title · Subtitle · Buttons ── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="relative mt-8 flex flex-col items-center text-center px-6"
        style={{ zIndex: 5 }}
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

      {/* ── Responsive overrides ── */}
      <style>{`
        @media (max-width: 479px) {
          .editorial-callout {
            display: none !important;
          }
        }
        @media (max-width: 767px) {
          .editorial-callout {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
