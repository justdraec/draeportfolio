import { Fragment, useRef } from "react";
import { aboutStory } from "@/data/aboutAndServices";
import { useScrubReveal } from "@/hooks/useScrubReveal";

/** Each word on its own, so the paragraph can fill in along with the scroll. */
const Words = ({ children }: { children: string }) => (
  <>
    {children.split(" ").map((word, i) => (
      <Fragment key={i}>
        {i > 0 && " "}
        <span data-scrub="word">{word}</span>
      </Fragment>
    ))}
  </>
);

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useScrubReveal(sectionRef);

  const scrollToWork = () => {
    document.querySelector("#services")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative bg-white text-black min-h-[100svh] flex items-center py-28 md:py-40 px-6 overflow-clip"
    >

      {/* Centered Statement */}
      <div className="relative z-10 w-full max-w-2xl mx-auto text-center">
        <span data-scrub="fade" data-from="0.05" data-to="0.28" className="inline-flex items-center gap-2 rounded-full bg-[#d5f9eb] px-3.5 py-1 text-xs font-semibold text-[#062b55] mb-5">
          <span className="h-2 w-2 rounded-full bg-[#00c5ad]" aria-hidden="true" />
          Vibe Coder · Creator of Laundrae
        </span>

        {/* Outline first, then it fills in black */}
        <h2
          data-scrub="heading"
          data-from="0.12"
          data-to="0.45"
          className="font-display uppercase tracking-[-0.03em] leading-none"
          style={{
            fontSize: "clamp(44px, 7.5vw, 96px)",
            WebkitTextStroke: "1.5px #000000",
          }}
        >
          {aboutStory.heading}
        </h2>

        <p className="mt-8 text-sm sm:text-base md:text-[17px] leading-[1.7] text-black/85 max-w-[54ch] mx-auto">
          <Words>
            I came from Human Resource Management and social media, not traditional engineering—so I obsess over real bottlenecks and audience hooks. Today I vibe-code full products like
          </Words>{" "}
          <span
            className="italic font-semibold text-[#0a5c50]"
            style={{ fontFamily: "'Fraunces', Georgia, serif" }}
          >
            <Words>Laundrae (live on Google Play)</Words>
          </span>
          <Words>
            , wire production n8n &amp; Make.com AI workflows, and produce the launch videos and graphics that convert users.
          </Words>
        </p>

        <div data-scrub="fade" data-from="0.78" data-to="0.96" className="about-cta mt-10 flex justify-center">
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              scrollToWork();
            }}
            className="aurora-pill-btn inline-flex items-center justify-center rounded-full px-10 py-3.5 text-xs sm:text-[13px] font-bold uppercase tracking-[0.12em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
          >
            {aboutStory.ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
