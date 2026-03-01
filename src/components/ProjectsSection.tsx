import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionLabel from "./SectionLabel";

const spring = { type: "spring" as const, stiffness: 70, damping: 20 };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { ...spring } },
};

/* Simple flat white SVG icons */
const NetworkIcon = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="40" cy="20" r="6" stroke="white" strokeWidth="2" />
    <circle cx="20" cy="55" r="6" stroke="white" strokeWidth="2" />
    <circle cx="60" cy="55" r="6" stroke="white" strokeWidth="2" />
    <line x1="37" y1="25" x2="23" y2="50" stroke="white" strokeWidth="1.5" />
    <line x1="43" y1="25" x2="57" y2="50" stroke="white" strokeWidth="1.5" />
    <line x1="26" y1="55" x2="54" y2="55" stroke="white" strokeWidth="1.5" />
  </svg>
);

const MicIcon = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="32" y="16" width="16" height="30" rx="8" stroke="white" strokeWidth="2" />
    <path d="M24 42C24 50.8366 31.1634 58 40 58C48.8366 58 56 50.8366 56 42" stroke="white" strokeWidth="2" />
    <line x1="40" y1="58" x2="40" y2="66" stroke="white" strokeWidth="2" />
    <line x1="32" y1="66" x2="48" y2="66" stroke="white" strokeWidth="2" />
  </svg>
);

const FunnelIcon = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 20H64L46 44V60L34 66V44L16 20Z" stroke="white" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

const LoopIcon = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="30" cy="40" r="14" stroke="white" strokeWidth="2" />
    <circle cx="50" cy="40" r="14" stroke="white" strokeWidth="2" />
  </svg>
);

const projectIcons: Record<string, React.FC> = {
  "opportunity-surfacer": NetworkIcon,
  "voice-agent": MicIcon,
  "smart-inbox": FunnelIcon,
  "website-scraper": LoopIcon,
};

interface Project {
  id: string;
  title: string;
  shortTitle: string;
  techPills: string[];
}

const projects: Project[] = [
  {
    id: "opportunity-surfacer",
    title: "Opportunity Surfacer RAG Agent",
    shortTitle: "Opportunity Surfacer",
    techPills: ["n8n", "Apify", "Pinecone", "OpenAI", "Sheets"],
  },
  {
    id: "voice-agent",
    title: "AI Lead Qualifier + Voice Caller",
    shortTitle: "Voice Agent",
    techPills: ["n8n", "Gemini", "VAPI", "Sheets"],
  },
  {
    id: "smart-inbox",
    title: "Local RAG Agent",
    shortTitle: "RAG Agent",
    techPills: ["LangflowAI", "Ollama", "ChromaDB", "RAG"],
  },
  {
    id: "website-scraper",
    title: "Business Website Scraper & Lead Engine",
    shortTitle: "Lead Engine",
    techPills: ["n8n", "Apify", "OpenAI", "Sheets"],
  },
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const Icon = projectIcons[project.id] || NetworkIcon;

  return (
    <motion.div
      variants={fadeUp}
      style={{ "--index": index } as React.CSSProperties}
    >
      <div
        ref={cardRef}
        data-cursor-hover
        className="group relative rounded-2xl overflow-hidden aspect-[4/3] cursor-none transition-transform duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02]"
        style={{
          background: "radial-gradient(ellipse at 20% 80%, hsl(0 0% 12%) 0%, hsl(0 0% 5%) 100%)",
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Centered icon */}
        <div className="absolute inset-0 flex items-center justify-center z-[5]">
          <div className="opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
            <Icon />
          </div>
        </div>

        {/* Bottom title — always visible */}
        <div className="absolute bottom-0 left-0 right-0 z-[6] p-5 bg-gradient-to-t from-black/70 to-transparent">
          <p className="text-foreground font-semibold text-sm">{project.title}</p>
        </div>

        {/* Hover slide-up overlay — neon green bg */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 400, damping: 35 }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6"
              style={{ background: "hsl(var(--primary))" }}
            >
              <motion.h3
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.03, duration: 0.2 }}
                className="font-display text-2xl md:text-3xl text-primary-foreground text-center uppercase tracking-wide mb-4"
              >
                {project.shortTitle}
              </motion.h3>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.2 }}
                className="flex flex-wrap justify-center gap-2"
              >
                {project.techPills.map((pill) => (
                  <span
                    key={pill}
                    className="px-3 py-1 text-[11px] font-medium text-primary-foreground bg-black/20 rounded-full"
                  >
                    {pill}
                  </span>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => (
  <section id="projects" className="py-24 relative overflow-hidden">
    <div className="container mx-auto px-6 relative z-10">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={stagger}
        className="mb-12"
      >
        <motion.div variants={fadeUp}>
          <SectionLabel label="Projects" />
        </motion.div>
      </motion.div>

      <motion.div
        className="grid md:grid-cols-2 gap-4"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </motion.div>
    </div>
  </section>
);

export default ProjectsSection;
