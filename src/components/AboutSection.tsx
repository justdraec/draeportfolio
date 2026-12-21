import { motion } from "framer-motion";
import { aboutStory } from "@/data/aboutAndServices";

const AboutSection = () => {
  const scrollToWork = () => {
    document.querySelector("#services")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="about"
      className="relative bg-white text-black py-28 md:py-40 px-6 overflow-clip"
    >

      {/* Centered Statement */}
      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#d5f9eb] px-3.5 py-1 text-xs font-semibold text-[#062b55] mb-5">
          <span className="h-2 w-2 rounded-full bg-[#00c5ad]" aria-hidden="true" />
          Vibe Coder · Creator of Laundrae
        </span>

        {/* Hollow-to-Solid Black Scroll Motif */}
        <motion.h2
          initial={{ color: "rgba(0,0,0,0)" }}
          whileInView={{ color: "rgba(0,0,0,1)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="reveal-heading font-display uppercase tracking-[-0.03em] leading-none"
          style={{
            fontSize: "clamp(44px, 7.5vw, 96px)",
            WebkitTextStroke: "1.5px #000000",
          }}
        >
          {aboutStory.heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 text-sm sm:text-base md:text-[17px] leading-[1.7] text-black/85 max-w-[54ch] mx-auto"
        >
          I came from Human Resource Management and social media, not traditional engineering—so I
          obsess over real bottlenecks and audience hooks. Today I vibe-code full products like{" "}
          <span
            className="italic font-semibold text-[#0a5c50]"
            style={{ fontFamily: "'Fraunces', Georgia, serif" }}
          >
            Laundrae (live on Google Play)
          </span>
          , wire production n8n &amp; Make.com AI workflows, and produce the launch videos and
          graphics that convert users.
        </motion.p>

        <div className="mt-10 flex justify-center">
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
