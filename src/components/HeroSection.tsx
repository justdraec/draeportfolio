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
      className="hero relative flex bg-white text-black px-5 sm:px-10 md:px-14 pt-4 md:pt-8 pb-8 lg:pb-0 overflow-x-clip"
    >
      <div className="w-full max-w-[1380px] mx-auto flex flex-col items-center">
        {/* Giant Edge-to-Edge Display Headline */}
        <h1
          className="w-full text-center font-display uppercase text-black leading-[0.88] tracking-[-0.03em] select-none relative z-[1]"
          style={{ fontSize: "var(--hero-type)" }}
        >
          {hero.headline}
        </h1>

        {/* The character fills what's left of the screen. From lg up it stands on the bottom edge, with
            the statement and button beside its head; below that they stack underneath. */}
        <div className="relative z-[2] w-full flex-1 -mt-5 sm:-mt-10 md:-mt-16 flex flex-col items-center gap-5">
          {/* Left 3-Line Uppercase Intro Statement + Laundrae Creator Pill */}
          <div className="hero-side left-0 order-2 text-center lg:text-left">
            <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.06em] leading-[1.45] text-black/90 max-w-[260px] mx-auto lg:mx-0">
              {hero.leftStatementLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <p className="mt-2.5 text-[13px] sm:text-sm leading-snug text-black/70 max-w-[260px] mx-auto lg:mx-0">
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
          <div className="order-1 relative w-full flex-1 min-h-[260px]">
            <img
              src={draeCharacter}
              alt="Drae Cabatit — Stylized Character Portrait"
              width={612}
              height={822}
              loading="eager"
              className="hero-character absolute inset-0 h-full w-full object-contain object-top lg:object-bottom select-none"
            />
          </div>

          {/* Right Signature Laundrae-Tinted Pill CTA */}
          <div className="hero-side right-0 order-3 flex justify-center">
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
