import { siteConfig } from "@/data/siteConfig";
import LaundraeTicketBadge from "./LaundraeTicketBadge";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-black rounded-t-[28px] md:rounded-t-[38px] pt-14 md:pt-20 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 md:px-14 pb-10 md:pb-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Left: Hollow Black-Outlined Stacked Wordmark + .pro Ticket Badge */}
          <div className="md:col-span-6">
            <div className="flex flex-wrap items-end gap-3">
              <p
                className="font-display uppercase text-stroke-black leading-[0.88] tracking-[-0.02em] select-none"
                style={{ fontSize: "clamp(42px, 5.5vw, 76px)" }}
              >
                DRAE
                <br />
                CABATIT
              </p>
              <LaundraeTicketBadge leftText="drae" ticketText=".pro" notchBg="#ffffff" size="md" className="mb-1.5" />
            </div>
            <p className="mt-4 text-xs text-zinc-600">
              © {currentYear} {siteConfig.brandName}. All rights reserved.
            </p>
          </div>

          {/* Middle-Right: SOCIAL */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-black mb-4">
              SOCIAL
            </p>
            <ul className="space-y-2.5 text-sm text-zinc-700">
              <li>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-black transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-black transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.laundraeWeb}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-black transition-colors"
                >
                  Laundrae.com
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.laundraePlay}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-black transition-colors"
                >
                  Google Play
                </a>
              </li>
            </ul>
          </div>

          {/* Far-Right: CONTACT */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-black mb-4">
              CONTACT
            </p>
            <ul className="space-y-2.5 text-sm text-zinc-700">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-black transition-colors"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="text-zinc-600">{siteConfig.location}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Edge Signature Graphic: 8 Edge-to-Edge Bauhaus Shapes (weaving Laundrae Navy & Mint) */}
      <div
        aria-hidden="true"
        className="w-full grid grid-cols-8 gap-1 sm:gap-2 px-1 sm:px-2 items-end select-none"
      >
        <svg viewBox="0 0 100 100" className="w-full h-auto bauhaus-shape" style={{ animationDelay: "0s", color: "#062b55" }}>
          <rect x="35" y="6" width="30" height="88" rx="15" fill="currentColor" transform="rotate(45 50 50)" />
          <rect x="35" y="6" width="30" height="88" rx="15" fill="currentColor" transform="rotate(-45 50 50)" />
        </svg>

        <svg viewBox="0 0 100 100" className="w-full h-auto bauhaus-shape" style={{ animationDelay: "-1.2s", color: "#00c5ad" }}>
          <circle cx="28" cy="28" r="22" fill="currentColor" />
          <circle cx="72" cy="28" r="22" fill="currentColor" />
          <circle cx="28" cy="72" r="22" fill="currentColor" />
          <circle cx="72" cy="72" r="22" fill="currentColor" />
        </svg>

        <svg viewBox="0 0 100 100" className="w-full h-auto bauhaus-shape" style={{ animationDelay: "-2.4s", color: "#000000" }}>
          <path
            d="M16 14 H42 V56 A8 8 0 0 0 58 56 V14 H84 V56 A34 34 0 0 1 16 56 Z"
            fill="currentColor"
          />
        </svg>

        <svg viewBox="0 0 100 100" className="w-full h-auto bauhaus-shape" style={{ animationDelay: "-3.6s", color: "#ff2ea6" }}>
          <circle cx="50" cy="50" r="44" fill="currentColor" />
        </svg>

        <svg viewBox="0 0 100 100" className="w-full h-auto bauhaus-shape" style={{ animationDelay: "-4.8s", color: "#062b55" }}>
          <path d="M12 16 H84 L38 62 H88 V86 H16 L62 40 H12 Z" fill="currentColor" />
        </svg>

        <svg viewBox="0 0 100 100" className="w-full h-auto bauhaus-shape" style={{ animationDelay: "-6.0s", color: "#fb923c" }}>
          <path d="M10 10 C38 10 50 28 50 50 C50 28 62 10 90 10 V90 C62 90 50 72 50 50 C50 72 38 90 10 90 Z" fill="currentColor" />
        </svg>

        <svg viewBox="0 0 100 100" className="w-full h-auto bauhaus-shape" style={{ animationDelay: "-7.2s", color: "#00c5ad" }}>
          <polygon points="50,6 92,48 8,48" fill="currentColor" />
          <polygon points="50,48 92,92 8,92" fill="currentColor" />
        </svg>

        <svg viewBox="0 0 100 100" className="w-full h-auto bauhaus-shape" style={{ animationDelay: "-8.4s", color: "#000000" }}>
          <circle cx="50" cy="50" r="32" fill="none" stroke="currentColor" strokeWidth="24" />
        </svg>
      </div>
    </footer>
  );
};

export default Footer;
