// Replace with: import draePhoto from "@/assets/drae-about.png"; when you add your portrait
import draePhoto from "@/assets/n8n-headpic.webp";

const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const textBaseClass =
    "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[40%] font-bold uppercase leading-none tracking-[2px] whitespace-nowrap pointer-events-none select-none";
  const textSizeClass = "text-[clamp(55px,10vw,160px)]";
  const textSizeMobile = "max-md:text-[clamp(36px,14vw,56px)]";

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-[100px] pb-20 bg-[#F0EDE8]">
      {/* Available badge */}
      <div className="relative z-[5] mb-8 animate-fade-up">
        <div className="inline-flex items-center px-4 py-2 text-xs font-semibold rounded-full bg-[hsl(var(--primary)/0.08)] text-primary border border-[hsl(var(--primary)/0.2)] uppercase tracking-[1.5px]">
          <span className="relative flex h-2 w-2 mr-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Available for Projects
        </div>
      </div>

      {/* Layered hero composition container */}
      <div className="relative w-full flex flex-col items-center min-h-[55vh]">
        {/* Composition wrapper - positions text + photo + companions */}
        <div className="relative w-full flex justify-center items-center min-h-[400px] md:min-h-[500px] lg:min-h-[600px]">
          {/* Layer 1 — Solid "AUTOMATION" (behind photo, z-1) */}
          <div
            className={`${textBaseClass} z-[1] ${textSizeClass} ${textSizeMobile}`}
            style={{
              color: "#E84A1C",
              fontFamily: "'Bebas Neue', 'Oswald', sans-serif",
            }}
          >
            AUTOMATION
          </div>

          {/* Layer 2 — Photo (middle, z-2) */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[40%] z-[2] flex justify-center"
            style={{ mixBlendMode: "multiply" }}
          >
            <img
              src={draePhoto}
              alt="Drae Cabatit — AI Automation Specialist"
              className="h-[clamp(280px,40vh,380px)] md:h-[clamp(400px,55vh,600px)] w-auto object-contain"
              loading="eager"
            />
          </div>

          {/* Layer 3 — Outline "AUTOMATION" (in front of photo, z-3) */}
          <div
            className={`${textBaseClass} z-[3] ${textSizeClass} ${textSizeMobile} hero-outline-text`}
            style={{
              color: "transparent",
              fontFamily: "'Bebas Neue', 'Oswald', sans-serif",
            }}
          >
            AUTOMATION
          </div>

          {/* Layer 4 — Companion text: "Building" (upper-left, near A) */}
          <div
            className="absolute z-[4] font-normal italic text-[#1A1A1A]"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(14px, 1.8vw, 22px)",
              top: "18%",
              left: "12%",
            }}
          >
            Building
          </div>

          {/* Layer 4 — Companion text: "Workflows" (bottom-right, near N) */}
          <div
            className="absolute z-[4] font-medium text-[#1A1A1A]"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(13px, 1.6vw, 20px)",
              bottom: "22%",
              right: "12%",
            }}
          >
            Workflows
          </div>

          {/* Layer 4 — Arrow + "AI Automation Specialist" callout (left side) */}
          <div
            className="absolute z-[4] hidden min-[480px]:flex flex-col items-start"
            style={{
              top: "8%",
              left: "5%",
            }}
          >
            <span className="text-[#1A1A1A] mb-1" style={{ fontSize: "20px", lineHeight: 1 }}>
              ↙
            </span>
            <span
              className="font-normal text-[#1A1A1A] leading-tight max-w-[120px]"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(12px, 1.4vw, 16px)",
              }}
            >
              AI Automation Specialist
            </span>
          </div>
        </div>
      </div>

      {/* Content below (z-5) — Title, subtitle, buttons */}
      <div className="relative z-[5] mt-8 flex flex-col items-center text-center px-6 animate-fade-up animation-delay-200">
        <h2
          className="font-semibold uppercase tracking-[1px] text-foreground mb-4 max-w-[700px]"
          style={{
            fontFamily: "'Oswald', sans-serif",
            fontSize: "clamp(20px, 2.5vw, 24px)",
          }}
        >
          BUILDING THE FUTURE OF WORK: AGENTIC AI FOR MODERN OPERATIONS
        </h2>
        <p
          className="text-[15px] text-muted-foreground leading-[1.65] max-w-[560px] mb-8"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          I design and deploy autonomous systems that transform manual processes into intelligent, scalable workflows.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => scrollTo("#projects")}
            className="bg-primary text-primary-foreground px-9 py-3.5 rounded-lg text-sm font-semibold uppercase tracking-[1px] border-2 border-primary hover:opacity-90 transition-all duration-300"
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
      </div>
    </section>
  );
};

export default HeroSection;
