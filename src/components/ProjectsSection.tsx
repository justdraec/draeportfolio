import { useState, useRef, useCallback } from "react";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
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
  gradientBg: string;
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
    gradientBg: "radial-gradient(ellipse at 30% 70%, #1c1c1c 0%, #0d0d0d 100%)",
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
    gradientBg: "radial-gradient(ellipse at 30% 70%, #1c1c1c 0%, #0d0d0d 100%)",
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
    gradientBg: "radial-gradient(ellipse at 30% 70%, #1c1c1c 0%, #0d0d0d 100%)",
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
    gradientBg: "radial-gradient(ellipse at 30% 70%, #1c1c1c 0%, #0d0d0d 100%)",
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
const FunnelIcon = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="white" opacity={0.85}>
    <path d="M16 16h48L48 44v16l-16 8V44L16 16z" />
  </svg>
);
const MicIcon = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="white" opacity={0.85}>
    <rect x="30" y="12" width="20" height="36" rx="10" />
    <path d="M22 40c0 10 8 18 18 18s18-8 18-18" fill="none" stroke="white" strokeWidth="3" opacity={0.85} />
    <line x1="40" y1="58" x2="40" y2="68" stroke="white" strokeWidth="3" opacity={0.85} />
    <line x1="30" y1="68" x2="50" y2="68" stroke="white" strokeWidth="3" strokeLinecap="round" opacity={0.85} />
  </svg>
);
const StackIcon = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="white" opacity={0.85}>
    <rect x="18" y="20" width="44" height="10" rx="3" />
    <rect x="22" y="36" width="36" height="10" rx="3" />
    <rect x="26" y="52" width="28" height="10" rx="3" />
  </svg>
);
const SyncIcon = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" stroke="white" strokeWidth="3.5" opacity={0.85}>
    <path d="M54 30A16 16 0 0 0 26 30" />
    <path d="M26 50A16 16 0 0 0 54 50" />
    <polyline points="54,22 54,30 46,30" fill="none" />
    <polyline points="26,58 26,50 34,50" fill="none" />
  </svg>
);

const iconMap = { funnel: FunnelIcon, mic: MicIcon, stack: StackIcon, sync: SyncIcon };

const spring = { type: "spring" as const, stiffness: 70, damping: 20 };
const ease = [0.25, 0.1, 0.25, 1] as const;

const expandContentVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease, staggerChildren: 0.06 } },
  exit: { opacity: 0, y: 8, transition: { duration: 0.2, ease } },
};
const childVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease } },
  exit: { opacity: 0, y: 6, transition: { duration: 0.15 } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { ...spring } },
};

const ProjectCard = ({ project, isExpanded, onClick }: { project: Project; isExpanded: boolean; onClick: () => void }) => {
  const Icon = iconMap[project.iconType];

  return (
    <motion.div
      layout
      variants={fadeUp}
      whileHover={!isExpanded ? { y: -6, scale: 1.01 } : undefined}
      transition={{ layout: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }, type: "spring", stiffness: 300, damping: 20 }}
      className={isExpanded ? "col-span-full" : ""}
    >
      <Card
        className="group cursor-pointer border border-border shadow-none rounded-2xl overflow-hidden transition-all duration-300 hover:border-primary hover:bg-[hsl(72,89%,60%,0.08)] hover:shadow-[0_0_0_2px_hsl(var(--primary)),0_0_40px_rgba(212,245,60,0.25)]"
        style={{ background: "transparent" }}
        onClick={onClick}
      >
        {/* Icon Area */}
        <div
          className="relative flex items-center justify-center overflow-hidden"
          style={{ background: project.gradientBg, aspectRatio: isExpanded ? undefined : "16/10", minHeight: isExpanded ? 180 : undefined }}
        >
          <Icon />
          {/* Title + tech overlay on hover — slides up */}
          <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-gradient-to-t from-black/80 via-black/50 to-transparent p-5 pt-10">
            <p className="font-semibold text-[15px] text-white leading-tight">{project.title}</p>
            <p className="text-[11px] text-white/60 mt-1 uppercase tracking-wider">{project.techPills.join(" · ")}</p>
          </div>
        </div>

        {/* Expanded content */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div key="content" initial="hidden" animate="visible" exit="exit" variants={expandContentVariants}>
              <CardHeader className="p-7 pb-4">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground mb-2">{project.tag}</p>
                <h3 className="font-semibold text-xl uppercase mb-2 text-primary">{project.title}</h3>
                <p className="text-[13px] text-muted-foreground leading-relaxed mb-4">{project.impact}</p>
                <div className="flex flex-wrap gap-2">
                  {project.techPills.map((pill) => (
                    <span key={pill} className="px-3 py-1 text-[11px] font-medium text-primary bg-[hsl(var(--primary)/0.08)] rounded-full">{pill}</span>
                  ))}
                </div>
              </CardHeader>
              <CardContent className="px-7 pb-7 pt-0 border-t border-border mt-2">
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.3, delay: 0.05 } }}
                  exit={{ opacity: 0, y: -8, scale: 0.98, transition: { duration: 0.18 } }}
                  className="mt-6 mb-6 rounded-xl overflow-hidden border border-border"
                >
                  <img src={project.workflowImage} alt={`${project.title} workflow`} className="w-full h-auto" />
                </motion.div>
                <div className="grid md:grid-cols-3 gap-6">
                  <motion.div variants={childVariants}>
                    <h4 className="font-semibold text-sm uppercase mb-2">The Challenge</h4>
                    <p className="text-[13px] text-muted-foreground">{project.challenge}</p>
                  </motion.div>
                  <motion.div variants={childVariants}>
                    <h4 className="font-semibold text-sm uppercase mb-2">The Solution</h4>
                    <ul className="space-y-2">
                      {project.solution.map((s, i) => (
                        <li key={i} className="text-[13px] text-muted-foreground">{s}</li>
                      ))}
                    </ul>
                  </motion.div>
                  <motion.div variants={childVariants}>
                    <h4 className="font-semibold text-sm uppercase mb-2">The Impact</h4>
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
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="mb-12"
        >
          <motion.div variants={fadeUp}><SectionLabel label="Projects" /></motion.div>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-4"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <AnimatePresence mode="popLayout">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isExpanded={expandedProject === project.id}
                onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
              />
            ))}
          </AnimatePresence>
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
    </section>
  );
};

export default ProjectsSection;
