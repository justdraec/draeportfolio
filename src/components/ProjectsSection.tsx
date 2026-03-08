import { useState, useEffect } from "react";
import { ArrowRight, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import SectionLabel from "./SectionLabel";
import workflowInboxManager from "@/assets/workflow-inbox-manager.png";
import workflowVoiceAgent from "@/assets/workflow-voice-agent.png";
import workflowMarketScraper from "@/assets/workflow-market-scraper.png";
import workflowOpportunitySurfacer from "@/assets/workflow-opportunity-surfacer.png";
import { useSiteContent } from "@/hooks/useSiteContent";

interface Project {
  id: string;
  tag: string;
  title: string;
  impact: string;
  iconType: "funnel" | "mic" | "stack" | "sync";
  client: string;
  challenge: string;
  solution: string[];
  result: string;
  workflowImage: string;
  techPills: string[];
}

const defaultProjects: Project[] = [
  {
    id: "opportunity-surfacer",
    tag: "Lead Gen · Recruitment",
    title: "Opportunity Surfacer RAG Agent",
    impact: "Hours of daily research → fully automated pipeline",
    iconType: "funnel",
    workflowImage: workflowOpportunitySurfacer,
    techPills: ["n8n", "Apify", "Pinecone", "OpenAI", "Sheets"],
    client: "Style Driven, a creative staffing and talent agency connecting brands with top-tier creative professionals across design, marketing, and content.",
    challenge: "Style Driven's team was spending hours every day manually browsing LinkedIn and job boards, filtering through hundreds of irrelevant posts to find the handful of roles that matched their niche: creative industry positions with the right title, seniority, and salary range. It was slow, inconsistent, and completely unsustainable as their pipeline grew. The real cost wasn't just time. It was missed opportunities. Quality leads were slipping through because no one had the bandwidth to check every source, every day, without fail.",
    solution: [
      "Automated Daily Scraping. n8n triggers Apify's LinkedIn Job Scraper on a scheduled run, pulling fresh job posts from LinkedIn across targeted creative industry categories every single day.",
      "Data Normalization and Deduplication. Raw scraped data is cleaned, normalized, and checked against previous entries to make sure no duplicate leads pollute the pipeline.",
      "AI-Powered Qualification. Each job post is passed through an OpenAI-powered Lead Qualifier Agent with a custom qualification prompt. The agent evaluates the post against Style Driven's criteria: job title relevance, seniority level, salary range, and creative industry alignment. Only posts that pass all criteria move forward.",
      "RAG Memory Layer. Pinecone vector storage acts as the agent's long-term memory, storing past qualified and rejected posts so the AI gets smarter over time, learning which opportunities are actually worth surfacing and avoiding repeat evaluations of the same content.",
      "CRM Delivery. Qualified leads are automatically pushed into a structured Google Sheets CRM with full context: job title, company, salary, URL, qualification score, and reasoning. The team opens their CRM each morning to a pre-filtered list of actionable leads.",
    ],
    result: "Style Driven went from spending 3 to 4 hours daily on manual job board research to zero. Every morning, a fresh set of pre-qualified, high-relevance leads is waiting in their CRM, sourced, filtered, and scored by AI overnight. The team now spends their time where it matters: placing talent, not hunting for leads.",
  },
  {
    id: "smart-inbox",
    tag: "Operations · Communication",
    title: "Smart Inbox Manager",
    impact: "3+ hrs/day → under 30 min · 25 hrs/week saved",
    iconType: "stack",
    workflowImage: workflowInboxManager,
    techPills: ["n8n", "Outlook", "OpenAI", "RAG"],
    client: "ScottGrowthStrategies, a consultancy specializing in fixing broken go-to-market systems for Managed Service Providers (MSPs), IT firms, and SaaS companies.",
    challenge: "Scott's inbox was receiving 160+ emails per day, a mix of potential client inquiries, existing client updates, vendor noise, newsletters, and internal threads. He was spending over 3 hours daily just sorting through emails to figure out what needed his attention, what could wait, and what needed a reply. The deeper problem was that important prospects were getting buried. By the time Scott found and responded to a high-value inquiry, the momentum was gone. He needed a system that could act fast on what mattered without him having to be in the inbox all day.",
    solution: [
      "Real-Time Inbox Monitoring. n8n watches Scott's Outlook inbox continuously. The moment a new email arrives, it enters the pipeline.",
      "AI Classification Engine. An OpenAI-powered agent reads each email and classifies it across a 4-tier priority system: High Priority (potential clients, urgent matters), Medium Priority (existing clients, active deals), Low Priority (follow-ups, general inquiries), and No Action Required (newsletters, notifications, vendor spam). Each email is automatically moved to its corresponding folder in Outlook.",
      "RAG Memory for Learning. A vector database stores records of every previously classified email. Before making a classification decision, the AI retrieves similar past emails and uses them as context, making the system genuinely smarter over time.",
      "AI-Drafted Replies in Scott's Voice. For every High Priority email, the agent drafts a reply trained on Scott's actual Sent folder, analyzing his writing style, tone, typical response structure, and language patterns. Every AI-drafted reply sounds like Scott wrote it.",
      "Priority Surface. High-priority emails are flagged and surfaced in a dedicated folder Scott checks twice a day. Everything else is organized and waiting when he has time.",
    ],
    result: "Scott went from spending 3+ hours a day managing his inbox to under 30 minutes. The system saves him 25 hours per week, time he now spends on client strategy and business development instead of email triage. More importantly, no high-value prospect goes unanswered. The AI catches them first, drafts a reply, and surfaces it for Scott's quick review, keeping response time fast and tone consistent.",
  },
  {
    id: "voice-agent",
    tag: "Lead Gen · Sales",
    title: "AI Lead Qualifier + Voice Caller",
    impact: "Eliminated the follow-up gap · 100% qualified pipeline",
    iconType: "mic",
    workflowImage: workflowVoiceAgent,
    techPills: ["Make", "Gemini", "VAPI", "Sheets", "Airtable"],
    client: "Personal Project. Built as a proof-of-concept to show what AI voice agent automation can do for service-based businesses running inbound lead qualification.",
    challenge: "Service-based businesses lose deals in the gap between a lead filling out a form and a sales rep actually reaching them. The average response time for inbound leads is over 5 hours, and by that point most prospects have already moved on. When sales reps do reach out, they spend the first half of every call just gathering basic qualification data before they can have a real conversation.",
    solution: [
      "Instant Trigger. The moment a prospect fills out an inquiry or booking form, Make.com detects the submission and immediately kicks off the workflow.",
      "AI Voice Call via VAPI. Within seconds, VAPI's voice agent calls the prospect's submitted phone number. The agent introduces itself as a representative, confirms their interest, and moves into a scripted but natural-sounding qualification conversation.",
      "Structured Qualification Conversation. The AI agent probes three key areas: Pain Points (what challenges are they facing?), Scope of Work (what outcomes are they looking for?), and Budget (do they have a realistic budget aligned with the service?). The agent listens, adapts follow-ups, and handles common objections naturally.",
      "Post-Call Intelligence. Once the call ends, the full transcript is passed through an OpenAI module that extracts structured data, scores the lead against the qualification criteria, and generates a concise call summary with key takeaways.",
      "CRM Routing and Notification. The lead is saved to an Airtable database with a Qualified or Not Qualified tag, full call transcript, extracted data points, and AI-generated summary. The sales team gets an instant notification with everything they need to take action.",
    ],
    result: "This system eliminates the follow-up gap entirely. Every new inquiry gets a call within seconds, gets qualified on the spot, and arrives in the CRM pre-scored and pre-summarized. Sales teams stop spending time on dead-end calls and start every conversation with context, intent data, and a clear signal on whether to move forward.",
  },
  {
    id: "website-scraper",
    tag: "Lead Gen · Data",
    title: "Business Website Scraper & Lead Engine",
    impact: "Manual prospecting → automated lead lists with enriched data",
    iconType: "sync",
    workflowImage: workflowMarketScraper,
    techPills: ["n8n", "Apify", "OpenAI", "Sheets"],
    client: "Personal Project / Prospecting Tool. Built to identify and qualify cold outreach targets in the home remodeling industry with no existing AI or automation infrastructure.",
    challenge: "Finding businesses that needed AI automation at scale without spending hours manually browsing directories and business listings. The target was home remodeling businesses: contractors, renovation firms, interior design studios, all operating without any visible AI integration or automation tooling, running entirely on referrals, manual follow-ups, and spreadsheets.",
    solution: [
      "Automated Web Scraping. n8n triggers Apify actors to crawl Google Maps listings, business directories, and contractor websites targeting the home remodeling vertical by geography and category.",
      "Data Extraction and Enrichment. For each business found, the system extracts structured data: business name, website, email, phone number, industry category, and business size signals. Apify handles the heavy crawling while n8n normalizes everything into a consistent schema.",
      "AI-Powered Qualification. Each scraped business profile is passed to an OpenAI agent that scores it against a custom Ideal Customer Profile rubric, evaluating website presence, CRM/automation/AI tool usage, and service volume signals. Businesses with no AI integration and high service volume get the highest scores.",
      "Pipeline Delivery. Qualified prospects are pushed to Google Sheets with full enriched context: contact info, qualification score, reasoning notes, and a suggested outreach angle based on the specific gaps the AI identified in their business profile.",
    ],
    result: "What used to take a full day of manual research, browsing directories, visiting websites one by one, copy-pasting contact info into a spreadsheet, now runs automatically every 15 minutes and delivers an enriched, pre-scored prospect list. This pipeline became the foundation for outbound outreach strategy, and the workflow architecture is directly transferable to any service-based business that needs a scalable prospecting system without a sales team.",
  },
];

// Static image + icon mapping (can't be stored in DB)
const workflowImages: Record<string, string> = {
  "opportunity-surfacer": workflowOpportunitySurfacer,
  "smart-inbox": workflowInboxManager,
  "voice-agent": workflowVoiceAgent,
  "website-scraper": workflowMarketScraper,
};
const iconTypes: Record<string, "funnel" | "mic" | "stack" | "sync"> = {
  "opportunity-surfacer": "funnel",
  "smart-inbox": "stack",
  "voice-agent": "mic",
  "website-scraper": "sync",
};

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

        {/* Client */}
        <p className="mt-3" style={{ fontSize: 14, color: isLight ? "#b4d10d" : "#d4f53c", lineHeight: 1.6, fontWeight: 600 }}>
          {project.client}
        </p>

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
  const { getContent } = useSiteContent();

  // Merge CMS data with static defaults (images + icons stay static)
  const cmsProjects = getContent("projects", "list", null as any);
  const projects: Project[] = defaultProjects.map((dp, i) => {
    const cms = cmsProjects && Array.isArray(cmsProjects) ? cmsProjects[i] : null;
    if (!cms) return dp;
    return {
      ...dp,
      ...cms,
      workflowImage: (cms?.workflowImage && cms.workflowImage.startsWith("http")) ? cms.workflowImage : (workflowImages[dp.id] || dp.workflowImage),
      iconType: iconTypes[dp.id] || dp.iconType,
    };
  });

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
