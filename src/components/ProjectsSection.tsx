import { useState, useRef, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import SectionLabel from "./SectionLabel";

type FilterType = "all" | "n8n" | "make";

/* Simple flat white SVG icons for each project category */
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
  tag: string;
  title: string;
  shortTitle: string;
  impact: string;
  tools: FilterType[];
  badge?: string;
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
    shortTitle: "Opportunity",
    impact: "Hours of daily research → fully automated pipeline",
    tools: ["n8n"],
    badge: "Featured",
    workflowImage: "",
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
    shortTitle: "Voice Agent",
    impact: "Eliminated the follow-up gap · 100% qualified pipeline",
    tools: ["make"],
    badge: "Live",
    workflowImage: "",
    techPills: ["n8n", "Gemini", "VAPI", "Sheets"],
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
    title: "Local RAG Agent",
    shortTitle: "RAG Agent",
    impact: "Fully offline AI document processing",
    tools: ["n8n"],
    workflowImage: "",
    techPills: ["LangflowAI", "Ollama", "ChromaDB", "RAG"],
    challenge: "Processing PDFs with AI while keeping all data local and private.",
    solution: [
      "PDF processor using Ollama for embeddings and chat.",
      "Everything runs locally — no cloud APIs, no data leaving the machine.",
      "Vector storage with ChromaDB for fast retrieval.",
    ],
    result: "Complete document processing pipeline that runs entirely on local hardware with zero data exposure.",
  },
  {
    id: "website-scraper",
    tag: "Lead Gen · Data",
    title: "Business Website Scraper & Lead Engine",
    shortTitle: "Lead Engine",
    impact: "Manual prospecting → automated lead lists with enriched data",
    tools: ["n8n"],
    workflowImage: "",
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

const toolFilters: { value: FilterType; label: string }[] = [
  { value: "all", label: "All Projects" },
  { value: "n8n", label: "n8n" },
  { value: "make", label: "Make.com" },
];

const spring = { type: "spring" as const, stiffness: 70, damping: 20 };

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { ...spring } },
};

const expandContentVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, staggerChildren: 0.06 } },
  exit: { opacity: 0, y: 8, transition: { duration: 0.2 } },
};
const childVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, y: 6, transition: { duration: 0.15 } },
};

/* Cursor-following pill label component */
const ProjectCard = ({ project, isExpanded, onToggle, index }: {
  project: Project;
  isExpanded: boolean;
  onToggle: () => void;
  index: number;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const card = cardRef.current;
    const pill = pillRef.current;
    if (!card || !pill) return;

    const onMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      pill.style.left = `${e.clientX - rect.left}px`;
      pill.style.top = `${e.clientY - rect.top}px`;
    };
    const onEnter = () => { pill.style.opacity = "1"; };
    const onLeave = () => { pill.style.opacity = "0"; };

    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseenter", onEnter);
    card.addEventListener("mouseleave", onLeave);

    return () => {
      card.removeEventListener("mousemove", onMove);
      card.removeEventListener("mouseenter", onEnter);
      card.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const Icon = projectIcons[project.id] || NetworkIcon;

  return (
    <motion.div
      layout
      variants={fadeUp}
      style={{ "--index": index } as React.CSSProperties}
      whileHover={!isExpanded ? { scale: 1.02 } : undefined}
      transition={{ layout: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }, type: "spring", stiffness: 300, damping: 20 }}
      className={isExpanded ? "col-span-full" : ""}
    >
      <Card
        ref={cardRef}
        data-cursor-hover
        className="group relative bg-card border border-border shadow-none rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
        onClick={onToggle}
        style={{ cursor: "none" }}
      >
        {/* Hover pill label */}
        <div
          ref={pillRef}
          className="absolute z-20 pointer-events-none whitespace-nowrap opacity-0 transition-opacity duration-150 -translate-x-1/2 -translate-y-full"
          style={{
            background: "hsl(var(--primary))",
            color: "white",
            fontFamily: "Inter, sans-serif",
            fontSize: "11px",
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            padding: "8px 18px",
            borderRadius: "999px",
          }}
        >
          {project.shortTitle}
        </div>

        {/* Card visual area with icon */}
        <div
          className="relative h-[220px] flex items-center justify-center rounded-t-2xl overflow-hidden"
          style={{ background: "radial-gradient(ellipse at 20% 80%, hsl(0 0% 10%) 0%, hsl(0 0% 5%) 100%)" }}
        >
          {project.badge && (
            <span className="absolute top-4 left-4 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider bg-primary text-primary-foreground rounded-full z-10">
              {project.badge}
            </span>
          )}
          <div className="opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
            <Icon />
          </div>
        </div>

        {/* Bottom overlay with title */}
        <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/70 to-transparent pointer-events-none z-[5]" style={{ bottom: isExpanded ? "auto" : 0 }}>
        </div>

        <CardHeader className="p-7 pb-4">
          <p className="text-[11px] uppercase tracking-wider text-muted-foreground mb-2">{project.tag}</p>
          <h3 className="font-heading text-xl font-semibold uppercase mb-2 group-hover:text-primary transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-[13px] text-muted-foreground leading-relaxed mb-4">
            {project.impact}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.techPills.map((pill) => (
              <span key={pill} className="px-3 py-1 text-[11px] font-medium text-primary bg-[hsl(var(--primary)/0.08)] rounded-full">
                {pill}
              </span>
            ))}
          </div>
        </CardHeader>

        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div key="content" initial="hidden" animate="visible" exit="exit" variants={expandContentVariants}>
              <CardContent className="px-7 pb-7 pt-0 border-t border-border mt-2">
                <div className="grid md:grid-cols-3 gap-6 mt-6">
                  <motion.div variants={childVariants}>
                    <h4 className="font-heading text-sm font-semibold uppercase mb-2">The Challenge</h4>
                    <p className="text-[13px] text-muted-foreground">{project.challenge}</p>
                  </motion.div>
                  <motion.div variants={childVariants}>
                    <h4 className="font-heading text-sm font-semibold uppercase mb-2">The Solution</h4>
                    <ul className="space-y-2">
                      {project.solution.map((s, i) => (
                        <li key={i} className="text-[13px] text-muted-foreground">{s}</li>
                      ))}
                    </ul>
                  </motion.div>
                  <motion.div variants={childVariants}>
                    <h4 className="font-heading text-sm font-semibold uppercase mb-2">The Impact</h4>
                    <p className="text-[13px] text-muted-foreground">{project.result}</p>
                  </motion.div>
                </div>
              </CardContent>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const [toolFilter, setToolFilter] = useState<FilterType>("all");
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const filteredProjects = toolFilter === "all" ? projects : projects.filter((p) => p.tools.includes(toolFilter));

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12"
        >
          <div className="flex-1">
            <motion.div variants={fadeUp}><SectionLabel label="Projects" /></motion.div>
          </div>
          <motion.div variants={fadeUp} className="mt-4 md:mt-0">
            <div className="flex gap-2">
              {toolFilters.map((f) => (
                <Button
                  key={f.value}
                  variant="outline"
                  size="sm"
                  onClick={() => setToolFilter(f.value)}
                  className={`text-xs uppercase tracking-wider rounded-full transition-all duration-300 ${
                    toolFilter === f.value
                      ? "bg-primary text-primary-foreground border-primary hover:bg-[hsl(var(--orange-hover))]"
                      : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                  }`}
                >
                  {f.label}
                </Button>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          key={toolFilter}
          className="grid md:grid-cols-2 gap-4"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                isExpanded={expandedProject === project.id}
                onToggle={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
                index={index}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">No projects match the selected filters.</div>
        )}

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
    </section>
  );
};

export default ProjectsSection;
