import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SectionLabel from "./SectionLabel";
import draePhotoStatic from "@/assets/drae-about-3.png";
import styleDrivenLogo from "@/assets/logos/style-driven.svg";
import styleDrivenLogoDark from "@/assets/logos/style-driven-dark.svg";
import { useSiteContent } from "@/hooks/useSiteContent";

const spring = { type: "spring" as const, stiffness: 70, damping: 20 };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { ...spring } },
};

const defaultAboutSections = [
  {
    heading: "How It Started",
    text: "I didn't come from engineering. I studied Human Resource Management and briefly did social media management after and both are repetitive work if you're doing them the traditional way. I was good at it, but I kept thinking: there has to be a better way to do this.\n\nThen I stumbled into AI automation. I don't even remember exactly what I watched or read first, but the moment I saw a workflow automate something I used to spend hours doing, I couldn't stop. I stayed up late just figuring out how things connected. Not because I had to. Because I wanted to.",
  },
  {
    heading: "How I Learned",
    text: "I didn't take a course and follow a curriculum. I learned by building. My first real project was a mess: broken connections, bad JSON, logic that only made sense in my head. But I fixed it. And when it finally ran, I understood things no tutorial could teach me.\n\nI rebuilt workflows from scratch whenever I got stuck. I debugged until 3 AM. I documented my failures so I could avoid them the next time. Every project I built added a new layer to what I knew: Apify for scraping, Pinecone for vector storage, OpenAI for reasoning, VAPI for voice, Supabase for data. Piece by piece, I built a real skill set out of real problems.",
  },
  {
    heading: "Why I Love This",
    text: "What got me hooked wasn't the tech. It was the outcome. Watching a business owner tell me they saved 25 hours a week because of something I built. Seeing a workflow qualify 100 leads overnight without a single human touching it. That feeling of building something that actually works, that runs in the background while people sleep. That's what keeps me going.\n\nI'm still learning. My memory isn't perfect, and I have to look things up constantly. But I've learned that what matters isn't memorizing syntax. It's knowing how to think through a problem and knowing where to find the answer. That's what makes a builder, not a memorizer.",
  },
  {
    heading: "What I'm Building Toward",
    text: "I want to be the person small and mid-sized businesses call when they're drowning in manual work and don't know where to start with AI. Not a consultant who gives advice, but a builder who delivers systems. Every project I take on is another proof point that this works, that I can deliver, and that AI automation isn't just a buzzword. It's a real solution.",
  },
];

const SocialBar = ({ links }: { links: { instagram: string; linkedin: string; github: string; upwork: string } }) => (
  <div
    className="flex items-center justify-between gap-4 bg-primary px-5 py-3.5 rounded-b"
    style={{ borderRadius: "0 0 4px 4px" }}
  >
    <a
      href={links.instagram}
      target="_blank"
      rel="noopener noreferrer"
      className="text-primary-foreground hover:opacity-60 transition-opacity"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    </a>
    <a
      href={links.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      className="text-primary-foreground hover:opacity-60 transition-opacity"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="2" width="20" height="20" rx="3" />
        <line x1="8" y1="11" x2="8" y2="16" />
        <line x1="8" y1="8" x2="8" y2="8.5" strokeLinecap="round" strokeWidth="2.5" />
        <path d="M12 16v-5m0 0c0-1.5 1-2 2.5-2S17 10 17 11.5V16" />
      </svg>
    </a>
    <a
      href={links.github}
      target="_blank"
      rel="noopener noreferrer"
      className="text-primary-foreground hover:opacity-60 transition-opacity"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77A5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    </a>
    <a
      href={links.upwork}
      target="_blank"
      rel="noopener noreferrer"
      className="text-primary-foreground hover:opacity-60 transition-opacity"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M18.5 7c-1.8 3.2-3 5.3-5.5 7.2C10.5 12.3 9.3 10.1 8 7H5.5v8.5c0 1.4 1.1 2.5 2.5 2.5s2.5-1.1 2.5-2.5V13c.8 1 2 1.7 3 1.7 2.8 0 5-2.4 5-5.3V7h-2z" />
      </svg>
    </a>
  </div>
);

const AboutText = ({ shortBio, sections }: { shortBio: string; sections: { heading: string; text: string }[] }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={stagger}
      className="flex flex-col justify-center"
    >
      <motion.p variants={fadeUp} className="text-[18px] text-muted-foreground leading-[1.8]">
        {shortBio}
      </motion.p>

      <motion.div variants={fadeUp} className="mt-6">
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 text-foreground dark:text-primary hover:opacity-80 transition-opacity text-sm font-semibold uppercase tracking-wider"
        >
          {expanded ? "Read Less" : "Read More"}
          <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.3 }}>
            <ChevronDown size={16} />
          </motion.span>
        </button>
      </motion.div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-6 space-y-8">
              {sections.map((section) => (
                <div key={section.heading}>
                  <h4 className="text-foreground dark:text-primary font-semibold text-sm uppercase tracking-wider mb-3">
                    {section.heading}
                  </h4>
                  {section.text.split("\n\n").map((paragraph, i) => (
                    <p key={i} className="text-[15px] text-muted-foreground leading-[1.8] mt-3 first:mt-0">
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const AboutSection = () => {
  const { getContent } = useSiteContent();

  const shortBio = getContent(
    "about",
    "short_bio",
    "I came from HR and social media, two worlds built entirely on repetitive, manual tasks. When I discovered I could automate those same tasks with AI, I stopped just doing the work and started building the systems that do it. Now I wire up n8n workflows, connect AI APIs, and ship automation that actually runs in production for real businesses.",
  );
  const sections = getContent("about", "sections", defaultAboutSections);
  const socialLinks = getContent("about", "social_links", {
    instagram: "#",
    linkedin: "https://www.linkedin.com/in/audrey-james-cabatit-252453240/",
    github: "#",
    upwork: "#",
  });
  const photoUrl = getContent("about", "photo_url", "");
  const draePhoto = photoUrl || draePhotoStatic;
  const poweredByLabel = getContent("about", "powered_by_label", "Powered By");
  const poweredByLogoUrl = getContent("about", "powered_by_logo_url", "");
  const poweredByLogo = poweredByLogoUrl || styleDrivenLogo;

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="mb-12"
        >
          <motion.div variants={fadeUp}>
            <SectionLabel label="About" />
          </motion.div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="flex flex-col items-center lg:items-start"
          >
            <motion.div variants={fadeUp}>
              <div className="mb-[-16px] ml-2 z-10 relative">
                <span className="font-brittany text-[36px] text-foreground leading-none select-none">D</span>
              </div>
              <div
                className="w-[340px] max-w-full"
                style={{ border: "1px solid hsl(var(--border))", borderRadius: "4px 4px 0 0" }}
              >
                <img
                  src={draePhoto}
                  alt="Drae Cabatit"
                  className="w-full h-auto object-cover"
                  style={{ display: "block" }}
                />
              </div>
              <div className="w-[340px] max-w-full">
                <SocialBar links={socialLinks} />
              </div>
            </motion.div>
            <motion.div variants={fadeUp} className="mt-8 flex flex-col items-center lg:items-start">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                {poweredByLabel}
              </span>
              <img
                src={poweredByLogoUrl || styleDrivenLogo}
                alt="Style Driven"
                className="w-[200px] h-auto dark:hidden"
              />
              <img
                src={poweredByLogoUrl || styleDrivenLogoDark}
                alt="Style Driven"
                className="w-[200px] h-auto hidden dark:block"
              />
            </motion.div>
          </motion.div>

          <AboutText shortBio={shortBio} sections={sections} />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
