import { useNavigate } from "react-router-dom";
import draeCharacter from "@/assets/drae-character.png";
import { siteConfig } from "@/data/siteConfig";
import LaundraeTicketBadge from "./LaundraeTicketBadge";

const HeroSection = () => {
  const navigate = useNavigate();
  const { hero } = siteConfig;

  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="top"
      className="relative bg-white text-black px-5 sm:px-10 md:px-14 pt-4 md:pt-8 pb-10 md:pb-16 overflow-x-clip"
    >
      <div className="max-w-[1380px] mx-auto flex flex-col items-center">
        {/* Giant Edge-to-Edge Display Headline */}
        <h1
          className="w-full text-center font-display uppercase text-black leading-[0.88] tracking-[-0.03em] select-none relative z-[1]"
          style={{ fontSize: "clamp(48px, 12vw, 184px)" }}
        >
          {hero.headline}
        </h1>

        {/* Layered Stylized Character + Asymmetric Flanking Statement & Aurora CTA */}
        <div className="relative z-[2] w-full -mt-5 sm:-mt-10 md:-mt-16 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-6 md:gap-8">
          {/* Left 3-Line Uppercase Intro Statement + Laundrae Creator Pill */}
          <div className="order-2 md:order-1 text-center md:text-left">
            <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.06em] leading-[1.45] text-black/90 max-w-[260px] mx-auto md:mx-0">
              {hero.leftStatementLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <p className="mt-2.5 text-[13px] sm:text-sm leading-snug text-black/70 max-w-[260px] mx-auto md:mx-0">
              {hero.valueLine}
            </p>

            <a
              href="/projects/apps"
              onClick={(e) => {
                e.preventDefault();
                navigate("/projects/apps");
              }}
              className="mt-3.5 inline-flex items-center gap-2 rounded-full border border-[#062b55]/15 bg-[#d5f9eb]/75 px-3 py-1.5 hover:bg-[#d5f9eb] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00c5ad]"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#062b55]">
                Creator of
              </span>
              <LaundraeTicketBadge notchBg="#dffaf0" size="sm" />
            </a>
          </div>

          {/* Center Stylized Character Overlapping Headline */}
          <div className="order-1 md:order-2 flex justify-center">
            <img
              src={draeCharacter}
              alt="Drae Cabatit — Stylized Character Portrait"
              width={612}
              height={822}
              loading="eager"
              className="h-[260px] sm:h-[340px] md:h-[420px] lg:h-[460px] w-auto object-contain select-none"
              style={{
                maskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
              }}
            />
          </div>

          {/* Right Signature Laundrae-Tinted Pill CTA */}
          <div className="order-3 flex justify-center md:justify-end">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#contact");
              }}
              className="aurora-pill-btn inline-flex items-center justify-center rounded-full px-9 sm:px-11 py-3.5 text-xs sm:text-[13px] font-bold uppercase tracking-[0.12em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00c5ad]"
            >
              {hero.ctaLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
