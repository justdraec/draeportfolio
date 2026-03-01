import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import TechStackLogos, { TechStackKey } from "@/components/TechStackLogos";
import SectionLabel from "./SectionLabel";
import workflowInboxManager from "@/assets/workflow-inbox-manager.png";
import workflowVoiceAgent from "@/assets/workflow-voice-agent.png";
import workflowMarketScraper from "@/assets/workflow-market-scraper.png";
import workflowOpportunitySurfacer from "@/assets/workflow-opportunity-surfacer.png";

type FilterType = "all" | "n8n" | "make";

interface Project {
  id: string;
  tag: string;
  title: string;
  impact: string;
  tools: FilterType[];
  badge?: string;
  emoji: string;
  gradientBg: string;
  challenge: string;
  solution: string[];
  result: string;
  workflowImage: string;
  techStack: TechStackKey[];
  techPills: string[];
}

const projects: Project[] = [
  {
    id: "opportunity-surfacer",
    tag: "Lead Gen · Recruitment",
    title: "Opportunity Surfacer RAG Agent",
    impact: "Hours of daily research → fully automated pipeline",
    tools: ["n8n"],
    badge: "Featured",
    emoji: "🔍",
    gradientBg: "linear-gradient(135deg, hsl(0 0% 8%), hsl(0 0% 12%))",
    workflowImage: workflowOpportunitySurfacer,
    techStack: ["n8n", "apify", "openai", "googlesheets"],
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
    tools: ["make"],
    badge: "Live",
    emoji: "📞",
    gradientBg: "linear-gradient(135deg, hsl(0 0% 8%), hsl(0 0% 14%))",
    workflowImage: workflowVoiceAgent,
    techStack: ["make", "vapi", "openai", "googlesheets", "apify"],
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
    impact: "Fully offline AI document processing",
    tools: ["n8n"],
    emoji: "📚",
    gradientBg: "linear-gradient(135deg, hsl(0 0% 7%), hsl(0 0% 11%))",
    workflowImage: workflowInboxManager,
    techStack: ["n8n", "openai"],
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
    impact: "Manual prospecting → automated lead lists with enriched data",
    tools: ["n8n"],
    emoji: "🕷️",
    gradientBg: "linear-gradient(135deg, hsl(0 0% 8%), hsl(0 0% 13%))",
    workflowImage: workflowMarketScraper,
    techStack: ["n8n", "apify", "openai", "googlesheets"],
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
                      ? "bg-primary text-primary-foreground border-primary hover:bg-[hsl(var(--neon-hover))]"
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
          className="grid md:grid-cols-2 gap-6"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const isExpanded = expandedProject === project.id;
              return (
                <motion.div
                  key={project.id}
                  layout
                  variants={fadeUp}
                  whileHover={!isExpanded ? { y: -6, scale: 1.01 } : undefined}
                  transition={{ layout: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }, type: "spring", stiffness: 300, damping: 20 }}
                  className={isExpanded ? "col-span-full" : ""}
                >
                  <Card
                    className={`group cursor-pointer bg-card border border-border shadow-none rounded-2xl overflow-hidden hover:border-primary/30 hover:shadow-[0_16px_50px_hsl(var(--primary)/0.08)] transition-colors duration-300 ${
                      isExpanded ? "ring-1 ring-primary/30" : ""
                    }`}
                    onClick={() => setExpandedProject(isExpanded ? null : project.id)}
                  >
                    {/* Image Area */}
                    <div className="relative h-[220px] flex items-center justify-center rounded-t-2xl overflow-hidden" style={{ background: project.gradientBg }}>
                      {project.badge && (
                        <span className="absolute top-4 left-4 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider bg-primary text-primary-foreground rounded-full">
                          {project.badge}
                        </span>
                      )}
                      <span className="text-[56px] group-hover:scale-110 transition-transform duration-500">{project.emoji}</span>
                      <svg className="absolute inset-0 w-full h-full opacity-[0.04]" viewBox="0 0 400 220">
                        <circle cx="340" cy="40" r="60" fill="none" stroke="white" strokeWidth="1" />
                        <circle cx="60" cy="180" r="40" fill="none" stroke="white" strokeWidth="1" />
                      </svg>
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
            })}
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
