import { useState, useEffect } from "react";
import { ArrowRight, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import SectionLabel from "./SectionLabel";
import workflowInboxManager from "@/assets/workflow-inbox-manager.png";
import workflowVoiceAgent from "@/assets/workflow-voice-agent.png";
import workflowMarketScraper from "@/assets/workflow-market-scraper.png";
import workflowOpportunitySurfacer from "@/assets/workflow-opportunity-surfacer.png";

interface Project {
  id: string;
  tag: string;
  title: string;
  impact: string;
  iconType: "funnel" | "mic" | "stack" | "sync";
  challenge: string;
  solution: string[];
  result: string;
  workflowImage: string;
  techPills: string[];
}

const projects: Project[] = [
  {
    id: "opportunity-surfacer",
    tag: "Lead Gen · Recruitment",
    title: "Opportunity Surfacer RAG Agent",
    impact: "Hours of daily research → fully automated pipeline",
    iconType: "funnel",
    workflowImage: workflowOpportunitySurfacer,
    techPills: ["n8n", "Apify", "Pinecone", "OpenAI", "Sheets"],
    challenge: "Finding job posts that match a client's target title and salary range is a tedious manual process.",
    solution: [
      "Daily Automated Scraping — n8n triggers Apify's LinkedIn Job Scraper on a daily schedule.",
      "High-Value Filtering — n8n normalizes and deduplicates scraped data.",
      "AI-Powered Qualification — Each post is routed through an OpenAI-powered Lead Qualifier Agent.",
      "Qualified Lead Routing — Only leads passing AI qualification are stored.",
    ],
    result: "Transformed hours-long daily research into a fully automated pipeline delivering only high-quality, pre-qualified opportunities.",
  },
  {
    id: "voice-agent",
    tag: "Lead Gen · Sales",
    title: "AI Lead Qualifier + Voice Caller",
    impact: "Eliminated the follow-up gap · 100% qualified pipeline",
    iconType: "mic",
    workflowImage: workflowVoiceAgent,
    techPills: ["Make", "Gemini", "VAPI", "Sheets"],
    challenge: "A service-based agency was losing speed-to-lead momentum.",
    solution: [
      "Instant Outbound Trigger — A Make.com scenario fires a Vapi outbound call within seconds.",
      "Automated Qualification & Recording — The AI agent screens leads against custom criteria.",
      "Post-Call Intelligence — An OpenAI module analyzes the transcript.",
      "CRM & Sales Notification — Qualified leads are automatically pushed into the CRM.",
    ],
    result: "Eliminated the follow-up gap entirely. The sales team now spends time exclusively on pre-qualified leads.",
  },
  {
    id: "smart-inbox",
    tag: "Operations · Communication",
    title: "Smart Inbox Manager",
    impact: "Automated email triage + AI-drafted responses",
    iconType: "stack",
    workflowImage: workflowInboxManager,
    techPills: ["n8n", "Outlook", "OpenAI", "RAG"],
    challenge: "Sorting through dozens of daily emails manually and drafting individual responses was consuming hours of productive time.",
    solution: [
      "Outlook RAG Agent — n8n monitors incoming Outlook emails and classifies them from high priority to low priority automatically.",
      "AI-Powered Drafting — OpenAI analyzes the user's previous sent emails to match tone and personality, then auto-drafts contextual replies.",
      "Priority Routing — High-priority emails surface immediately while low-priority ones are batched for later review.",
    ],
    result: "Transformed chaotic inboxes into an organized, priority-sorted system with AI-drafted responses that match the user's communication style.",
  },
  {
    id: "website-scraper",
    tag: "Lead Gen · Data",
    title: "Business Website Scraper & Lead Engine",
    impact: "Manual prospecting → automated lead lists with enriched data",
    iconType: "sync",
    workflowImage: workflowMarketScraper,
    techPills: ["n8n", "Apify", "OpenAI", "Sheets"],
    challenge: "Building targeted prospect lists from business websites required hours of manual research and data entry.",
    solution: [
      "Automated Web Scraping — n8n triggers Apify actors to crawl target business directories and websites.",
      "Data Extraction & Enrichment — Key business info (name, email, industry, size) is extracted and normalized.",
      "AI-Powered Qualification — OpenAI scores each lead based on ideal customer profile criteria.",
      "Pipeline Delivery — Qualified leads are pushed to Google Sheets with full context for the sales team.",
    ],
    result: "Replaced hours of manual prospecting with an automated pipeline delivering enriched, qualified leads daily.",
  },
];

// SVG Icons
const iconSize = "clamp(120px, 12vw, 180px)";

const FunnelIcon = () => (
  <svg width={iconSize} height={iconSize} viewBox="0 0 80 80" fill="white" opacity={0.85}>
    <path d="M16 16h48L48 44v16l-16 8V44L16 16z" />
  </svg>
);
const MicIcon = () => (
  <svg width={iconSize} height={iconSize} viewBox="0 0 80 80" fill="white" opacity={0.85}>
    <rect x="30" y="12" width="20" height="36" rx="10" />
    <path d="M22 40c0 10 8 18 18 18s18-8 18-18" fill="none" stroke="white" strokeWidth="3" opacity={0.85} />
    <line x1="40" y1="58" x2="40" y2="68" stroke="white" strokeWidth="3" opacity={0.85} />
    <line x1="30" y1="68" x2="50" y2="68" stroke="white" strokeWidth="3" strokeLinecap="round" opacity={0.85} />
  </svg>
);
const StackIcon = () => (
  <svg width={iconSize} height={iconSize} viewBox="0 0 80 80" fill="white" opacity={0.85}>
    <rect x="18" y="20" width="44" height="10" rx="3" />
    <rect x="22" y="36" width="36" height="10" rx="3" />
    <rect x="26" y="52" width="28" height="10" rx="3" />
  </svg>
);
const SyncIcon = () => (
  <svg width={iconSize} height={iconSize} viewBox="0 0 80 80" fill="none" stroke="white" strokeWidth="3.5" opacity={0.85}>
    <path d="M54 30A16 16 0 0 0 26 30" />
    <path d="M26 50A16 16 0 0 0 54 50" />
    <polyline points="54,22 54,30 46,30" fill="none" />
    <polyline points="26,58 26,50 34,50" fill="none" />
  </svg>
);

const iconMap = { funnel: FunnelIcon, mic: MicIcon, stack: StackIcon, sync: SyncIcon };

const spring = { type: "spring" as const, stiffness: 70, damping: 20 };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { ...spring } },
};

/* ───── Project Card ───── */
const ProjectCard = ({
  project,
  onClick,
}: {
  project: Project;
  onClick: () => void;
}) => {
  const Icon = iconMap[project.iconType];

  return (
    <motion.div variants={fadeUp} whileHover={{ y: -6, scale: 1.01 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
      <div
        className="group relative cursor-pointer rounded-2xl overflow-hidden project-card transition-all duration-[250ms] ease-out"
        style={{
          aspectRatio: "16/10",
        }}
        onClick={onClick}
      >
        {/* Preview image — z:1 */}
        <img
          src={project.workflowImage}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-0 group-hover:opacity-25 transition-opacity duration-[400ms] ease-in-out"
          style={{ zIndex: 1 }}
        />

        {/* Overlay — z:10 */}
        <div
          className="absolute inset-0 pointer-events-none project-card-overlay transition-opacity duration-[350ms] ease-in-out opacity-0 group-hover:opacity-[0.13]"
          style={{ zIndex: 10 }}
        />

        {/* Icon — z:20, clickable with hover scale */}
        <div className="absolute inset-0 flex items-center justify-center" style={{ zIndex: 20 }}>
          <button
            type="button"
            className="cursor-pointer transition-transform duration-[250ms] hover:scale-110"
            style={{ background: "none", border: "none", padding: 0 }}
            onClick={(e) => { e.stopPropagation(); onClick(); }}
            aria-label={`View ${project.title}`}
          >
            <Icon />
          </button>
        </div>

        {/* Slide-up label — z:30 */}
        <div
          className="absolute pointer-events-none project-label-slide project-card-label"
          style={{
            bottom: 20,
            left: 20,
            zIndex: 30,
            borderRadius: 10,
            padding: "10px 20px 12px 18px",
          }}
        >
          <span className="project-card-label-title" style={{ fontWeight: 700, fontSize: 14, lineHeight: 1.2, display: "block" }}>{project.title}</span>
          <span className="project-card-label-stack" style={{ fontSize: 10, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.07em", marginTop: 4, display: "block" }}>
            {project.techPills.join(" · ")}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

/* ───── Project Modal ───── */
const ProjectModal = ({ project, onClose }: { project: Project; onClose: () => void }) => {
  const [isLight, setIsLight] = useState(document.documentElement.getAttribute("data-theme") === "light");

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsLight(document.documentElement.getAttribute("data-theme") === "light");
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center p-4"
      style={{ zIndex: 500, background: isLight ? "rgba(0,0,0,0.6)" : "rgba(0,0,0,0.92)", backdropFilter: "blur(8px)" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <motion.div
        className="relative w-full overflow-y-auto"
        style={{ maxWidth: 900, maxHeight: "90vh", background: isLight ? "hsl(43, 33%, 95%)" : "#141414", borderRadius: 16, padding: 48 }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button onClick={onClose} className={`absolute top-5 right-6 hover:text-primary transition-colors ${isLight ? "text-[#121212]" : "text-white"}`} style={{ zIndex: 10 }}>
          <X size={28} />
        </button>

        {/* Image */}
        <img
          src={project.workflowImage}
          alt={`${project.title} workflow`}
          className="w-full rounded-lg"
          style={{ maxHeight: 420, objectFit: "cover" }}
        />

        {/* Title */}
        <h3 className="font-bold mt-7" style={{ fontSize: 42, fontFamily: "'Bebas Neue', sans-serif", lineHeight: 1.1, color: isLight ? "#121212" : "white" }}>
          {project.title}
        </h3>

        {/* Tech pills */}
        <div className="flex flex-wrap gap-2 mt-4">
          {project.techPills.map((pill) => (
            <span
              key={pill}
              className="uppercase"
              style={{
                background: isLight ? "#e8e8e8" : "#1f1f1f",
                color: isLight ? "#b4d10d" : "#d4f53c",
                fontSize: 11,
                padding: "4px 12px",
                borderRadius: 999,
                border: isLight ? "1px solid #d0d0d0" : "1px solid #2a2a2a",
                letterSpacing: "0.04em",
              }}
            >
              {pill}
            </span>
          ))}
        </div>

        {/* Description sections */}
        <div className="mt-6 space-y-6">
          <div>
            <h4 className="font-semibold text-sm uppercase mb-2" style={{ color: isLight ? "#b4d10d" : "#d4f53c" }}>The Challenge</h4>
            <p style={{ fontSize: 15, color: isLight ? "#121212" : "#aaaaaa", lineHeight: 1.75 }}>{project.challenge}</p>
          </div>
          <div>
            <h4 className="font-semibold text-sm uppercase mb-2" style={{ color: isLight ? "#b4d10d" : "#d4f53c" }}>The Solution</h4>
            <ul className="space-y-2">
              {project.solution.map((s, i) => (
                <li key={i} style={{ fontSize: 15, color: isLight ? "#121212" : "#aaaaaa", lineHeight: 1.75 }}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm uppercase mb-2" style={{ color: isLight ? "#b4d10d" : "#d4f53c" }}>The Impact</h4>
            <p style={{ fontSize: 15, color: isLight ? "#121212" : "#aaaaaa", lineHeight: 1.75 }}>{project.result}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ───── Section ───── */
const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={stagger} className="mb-12">
          <motion.div variants={fadeUp}><SectionLabel label="Projects" /></motion.div>
        </motion.div>

        <motion.div className="grid md:grid-cols-2 gap-4" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onClick={() => setSelectedProject(project)} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...spring, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Button
            variant="outline"
            size="lg"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="border-border text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all rounded-full active:scale-95"
          >
            Discuss an Automation for Your Business
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
