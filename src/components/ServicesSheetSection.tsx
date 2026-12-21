import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { studioServices, type ServiceTool } from "@/data/aboutAndServices";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/** Phones stack the cards; hover doesn't exist there, so scrolling lifts them instead. */
const STACK_QUERY = "(max-width: 767px)";

const ToolTile = ({ tool }: { tool: ServiceTool }) => (
  <span
    className="w-11 h-11 rounded-xl bg-white/95 shadow-[0_4px_14px_rgba(0,0,0,0.25)] flex items-center justify-center"
    title={tool.name}
  >
    {tool.src ? (
      <img
        src={tool.src}
        alt={tool.name}
        width={26}
        height={26}
        loading="lazy"
        className="w-[26px] h-[26px] object-contain"
      />
    ) : (
      <span
        role="img"
        aria-label={tool.name}
        className="font-display text-[15px] leading-none"
        style={{ color: tool.color ?? "#000" }}
      >
        {tool.letter}
      </span>
    )}
  </span>
);

const ServicesSheetSection = () => {
  const stacked = useMediaQuery(STACK_QUERY);
  const [lifted, setLifted] = useState(-1);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);

  // Phones: the card nearest the middle of the screen lifts as you scroll.
  useEffect(() => {
    if (!stacked) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = window.innerHeight / 2;
      let best = -1;
      let bestDist = Infinity;
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setLifted(bestDist < window.innerHeight * 0.35 ? best : -1);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [stacked]);

  return (
    <section
      id="services"
      className="relative w-full bg-black text-white rounded-[28px] md:rounded-[38px] px-6 sm:px-10 lg:px-16 pt-10 lg:pt-12 pb-14 overflow-hidden"
    >
      {/* Soft colour glows behind the glass */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute w-[420px] h-[420px] left-[6%] top-[32%] rounded-full bg-[#00c5ad] opacity-50 blur-[80px]" />
        <div className="absolute w-[520px] h-[520px] left-[40%] top-[6%] rounded-full bg-[#1d4ed8] opacity-50 blur-[80px]" />
        <div className="absolute w-[380px] h-[380px] left-[70%] top-[42%] rounded-full bg-[#7c3aed] opacity-50 blur-[80px]" />
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto">
        <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-tight text-white uppercase leading-[0.9]">
          SERVICES
        </h2>
      </div>

      <div className="glass-scene relative z-10" onMouseLeave={() => !stacked && setLifted(-1)}>
        <ul className="glass-stage" aria-label="Services">
          {studioServices.map((service, i) => (
            <li
              key={service.number}
              ref={(el) => (cardRefs.current[i] = el)}
              data-lift={lifted === i ? "true" : undefined}
              style={{ "--i": i } as CSSProperties}
              onMouseEnter={() => !stacked && setLifted(i)}
              onFocus={() => setLifted(i)}
              onBlur={() => !stacked && setLifted(-1)}
              className="glass-card"
            >
              {/* The whole card is the link, so a hover that lifts it always leads somewhere. */}
              <Link
                to={`/projects/${service.project}`}
                aria-label={`See ${service.title} work`}
                className="absolute inset-0 z-20 rounded-[inherit] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EE59D]"
              />
              <span className="flex items-center justify-between font-mono text-xs tracking-[0.08em] text-[#2EE59D]">
                {service.number}
                <span aria-hidden="true" className="glass-card-cta">
                  SEE WORK →
                </span>
              </span>
              <div className="flex flex-wrap gap-2" aria-label={`Tools for ${service.title}`}>
                {service.tools.map((tool) => (
                  <ToolTile key={tool.name} tool={tool} />
                ))}
              </div>
              <div>
                <h3 className="font-display uppercase text-[22px] lg:text-[23px] leading-[1.02]">
                  {service.title}
                </h3>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-300">
                  {service.liveSub}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ServicesSheetSection;
