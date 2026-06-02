import { useState, useEffect } from "react";
import { ArrowRight, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import SectionLabel from "./SectionLabel";
import workflowInboxManager from "@/assets/workflow-inbox-manager.png";
import workflowOpportunitySurfacer from "@/assets/workflow-opportunity-surfacer.png";
import workflowClientPortal from "@/assets/workflow-client-portal.svg";
import workflowClaudeOps from "@/assets/workflow-claude-ops.svg";
import workflowSettlementJourney from "@/assets/workflow-settlement-journey.svg";
import workflowWalkthrough from "@/assets/workflow-walkthrough.svg";
import workflowHandoverDefects from "@/assets/workflow-handover-defects.svg";
import scnWtBooking from "@/assets/scn-walkthrough-booking-confirmation.png";
import scnWt48 from "@/assets/scn-walkthrough-48h-reminder.png";
import scnWt24 from "@/assets/scn-walkthrough-24h-reminder.png";
import scnWtTrade from "@/assets/scn-walkthrough-trade-notification.png";
import scnDefPass from "@/assets/scn-defect-pass-action-webhook.png";
import scnDefUndo from "@/assets/scn-defect-undo-branch.png";
import scnDefNumber from "@/assets/scn-defect-auto-numbering.png";
import scnPortalDashboard from "@/assets/scn-portal-dashboard.png";
import scnPortalSignin from "@/assets/scn-portal-signin.png";
import scnSettlementLetter from "@/assets/scn-settlement-letter.png";
import { useSiteContent } from "@/hooks/useSiteContent";

interface Project {
  id: string;
  tag: string;
  title: string;
  impact: string;
  iconType: "funnel" | "mic" | "stack" | "sync" | "grid" | "spark";
  client: string;
  logic: string;
  challenge: string;
  solution: string[];
  result: string;
  workflowImage: string;
  techPills: string[];
  gallery?: { src: string; caption: string }[];
}

const defaultProjects: Project[] = [
  {
    id: "opportunity-surfacer",
    tag: "Lead Gen · Recruitment",
    title: "Opportunity Surfacer RAG Agent",
    impact: "Hours of daily research → fully automated pipeline",
    logic: "Lead-finding is really a daily filter problem, not a person scrolling. So the system scrapes broadly, then a memory-backed AI qualifier decides what's worth surfacing — the human only ever opens a short, pre-vetted list instead of hunting through hundreds of posts.",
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
    logic: "Mirror how a sharp executive assistant triages: strip the noise first, classify what's left by intent, then pre-draft the replies in the owner's own voice. The human is left with minutes of judgment instead of hours of sorting.",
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
    id: "client-portal",
    tag: "Client Portal · Real Estate",
    title: "Buyer & Homeowner Portal",
    impact: "Manual buyer updates → a 24/7 self-serve portal",
    logic: "One record per buyer in Airtable drives a single, stage-aware portal — the same screens show build progress before settlement and a home manual after — so each buyer always sees exactly what matters now, and the team works from one source of truth instead of scattered spreadsheets and email.",
    iconType: "grid",
    workflowImage: workflowClientPortal,
    techPills: ["Softr", "Airtable", "Make", "Resend"],
    gallery: [
      { src: scnPortalDashboard, caption: "The buyer dashboard — the frontend buyers log into, showing current step, documents, and walkthrough status. This is what the Make.com scenarios below quietly keep up to date." },
      { src: scnPortalSignin, caption: "Secure, branded buyer sign-in to the portal" },
    ],
    client: "A New Zealand residential property developer delivering a multi-lot coastal housing development. Client name withheld under NDA.",
    challenge: "The developer was managing every buyer's journey by hand. Settlement documents, build-progress updates, and walkthrough scheduling all lived in spreadsheets and email threads, so buyers had no single place to see where their purchase stood. The team fielded a constant stream of 'where's my settlement letter?' and 'when's my walkthrough?' calls. As the development filled up, the manual approach didn't scale and important updates slipped through the cracks.",
    solution: [
      "Private Portal on Softr + Airtable. Built a secure buyer portal in Softr backed by an Airtable operational database (projects, units, buyers, milestones, documents), so each buyer signs in to a journey personalized to their exact unit.",
      "Stage-Aware Experience. Pre-settlement buyers see live build progress and a settlement countdown. The moment they settle, the same portal flips to a homeowner view with their home manual, defect reporting, and warranty details.",
      "Self-Serve Document Center. A categorized library (Settlement, Legal, Construction, Handover, Walkthrough) gives buyers view and download access to every document, ending the back-and-forth email requests.",
      "Strict Data Isolation. Per-buyer access rules ensure every household sees only its own unit and documents, enforced as a privacy-compliance gate before the portal went live.",
    ],
    result: "The developer replaced manual, email-based status updates with a 24/7 self-serve portal that became every buyer's single source of truth. Status-chasing calls dropped, buyers stayed informed at each milestone, and the same system now scales to new buyers without extra admin work.",
  },
  {
    id: "claude-ops",
    tag: "AI Delivery System · Claude Code",
    title: "Claude Code AI Ops Layer",
    impact: "Hours of delivery overhead → single commands",
    logic: "Treat delivery overhead as software, not willpower. Each recurring task — schema checks, SOPs, pre-flight verification, status, comms, time-tracking — becomes a dedicated agent backed by a written SOP, so the work runs deterministically on command instead of depending on me remembering to do it.",
    iconType: "spark",
    workflowImage: workflowClaudeOps,
    techPills: ["Claude Code", "Make", "Airtable", "Notion"],
    client: "Built for my own delivery operations while running the multi-week automation engagement for the property developer above.",
    challenge: "Running a fast, multi-week build largely solo meant the overhead was relentless: validating Airtable schema before every automation, writing the contract-required SOP for each scenario, pre-flight-checking flows before going live, posting daily status, drafting stakeholder messages, and tracking billable time to the quarter-hour. All of it competed with the actual building.",
    solution: [
      "A Fleet of Custom Agents. I built 8 specialized subagents and 7 slash commands inside Claude Code (VS Code), each loading a written SOP and running deterministically instead of ad-hoc prompting.",
      "Build & Schema Guardrails. An Automation Architect and a Schema Governor agent design and validate every Make.com scenario against the live Airtable schema before anything gets built, catching breakage early.",
      "Docs & Verification on Autopilot. An SOP Author writes the contract-required documentation for each finished scenario, and a Work Verifier runs a pre-flight checklist before any flow goes live.",
      "Ops & Accountability. Daily Check-in, Stakeholder Comms, and Timesheet Logger agents draft standups and on-brand client messages and enforce billable-time integrity, so nothing slips and every hour is accounted for.",
    ],
    result: "The system compressed hours of recurring delivery overhead into single commands, keeping a solo engagement fully documented, verified, and on-budget. It proves I can build not just client automations, but the AI tooling that runs the delivery itself.",
  },
  {
    id: "settlement-journey",
    tag: "Settlement Automation · Make.com",
    title: "Settlement Journey Automation",
    impact: "Manual settlement coordination → hands-off pipeline",
    logic: "Anchor every message to a state change on the record — went unconditional, journey stage advanced, settlement marked complete — not to a person remembering a date, and gate each send behind an 'already sent' flag. The right communication then fires automatically, exactly once, at every milestone.",
    iconType: "funnel",
    workflowImage: workflowSettlementJourney,
    techPills: ["Make", "Airtable", "Resend"],
    gallery: [
      { src: scnSettlementLetter, caption: "Settlement Letter scenario in Make.com — scheduled Airtable lookup branching into personalized Resend emails" },
    ],
    client: "Part of a 14-scenario Make.com automation suite built for the New Zealand property developer's buyer portal.",
    challenge: "Moving a buyer from 'unconditional' to settled involved a chain of manual steps: granting portal access, sending the settlement letter and reminders, and confirming completion to the team. Across a pipeline of buyers it was repetitive and easy to miss a step, and a missed settlement-day update meant a buyer left in the dark on the biggest day of their purchase.",
    solution: [
      "Onboarding Trigger. The moment a buyer goes unconditional, a Make.com scenario provisions their portal access and sends a welcome email with a settlement countdown.",
      "Settlement Letter (6 weeks out). Replaced a manual, person-by-person send: a daily scenario finds any buyer whose journey stage has just advanced to 'Settlement Confirmed', emails the letter, and flips a 'sent' flag so no one is ever emailed twice.",
      "10-Day Call Trigger flags the pre-settlement reminder at exactly the right moment.",
      "Settlement-Day Cascade. A single trigger completes every milestone for the unit, emails each buyer a personalized 'Welcome Home,' and fires exactly one internal alert per unit so the team knows it's done.",
    ],
    result: "A multi-step manual checklist became a reliable, idempotent pipeline — each buyer gets the right message at the right milestone with zero coordinator effort. 'Already sent' guards (and verifying sends against email-delivery logs, not just database state) mean no buyer is ever double-emailed.",
  },
  {
    id: "walkthrough-coordination",
    tag: "Scheduling Automation · Make.com",
    title: "Walkthrough & Trade Coordination",
    impact: "Manual booking & reminders → a self-running scheduler",
    logic: "Make the booking record the single source of truth and let webhooks and schedules react to it: confirm on book, remind on a timer, release-and-rebook on reschedule, dispatch trades by grouping defects per supplier. Every step is idempotent, so nothing double-books or double-sends.",
    iconType: "sync",
    workflowImage: workflowWalkthrough,
    techPills: ["Make", "Airtable", "Resend"],
    gallery: [
      { src: scnWtBooking, caption: "Flow A — Booking Confirmation webhook (live execution log, all operations completed)" },
      { src: scnWt48, caption: "Flow B — 48-hour reminder scenario" },
      { src: scnWt24, caption: "Flow C — 24-hour reminder scenario" },
      { src: scnWtTrade, caption: "Daily 6pm trade notification — routes open defects to trades" },
    ],
    client: "Part of the same 14-scenario Make.com suite for the New Zealand property developer.",
    challenge: "Pre-handover walkthroughs were booked and reminded by hand. Buyers no-showed, slots double-booked, and the trades who needed to be on site had no reliable view of the next day's schedule. Coordinating it all manually ate hours every week.",
    solution: [
      "Instant Booking Confirmation (webhook). When a buyer confirms a slot in the portal, the scenario writes the booking to Airtable, emails a confirmation with a real calendar invite (Google / Outlook / Apple .ics attached), and alerts the team — while a guard rejects duplicate bookings on a unit. Joint owners are handled natively, so both buyers are notified.",
      "48-hour & 24-hour reminders. Scheduled daily, they pick up the slots coming due, email every owner with calendar links, then flip a 'reminder sent' flag so the same booking can never be reminded twice. Days with no walkthroughs exit silently.",
      "Self-service Reschedule. Validates the new slot, atomically releases the old one and books the new one, regenerates the calendar invite, and emails buyer + team — with two guard rails: it refuses changes inside a 12-hour cutoff and refuses a slot that was just taken.",
      "Daily Run-Sheet + Trade Dispatch. A 6am, timezone-aware run-sheet emails the day's walkthroughs to the principals; a 6pm scenario groups every open defect by trade and unit and sends each trade a branded email of exactly their items (room, priority, photos), stamping each defect 'notified' so nothing goes out twice.",
    ],
    result: "Scheduling, reminders, rescheduling and trade dispatch now run themselves. In one production run the trade-dispatch scenario sent 68 emails across 8 trades and 13 units in about 140 seconds — coordination that used to eat hours a week, gone, with built-in guards against double-bookings and double-sends.",
  },
  {
    id: "handover-defects",
    tag: "Post-Handover Automation · Make.com",
    title: "Handover, Defects & Onboarding",
    impact: "Ad-hoc post-handover tracking → defined automated flows",
    logic: "Every admin tap is a fire-and-forget webhook that writes back to the database as the source of truth. Operations are idempotent and self-healing, so a dropped request never corrupts state — the next page refresh simply re-reads the truth — and every action is attributed to whoever performed it.",
    iconType: "stack",
    workflowImage: workflowHandoverDefects,
    techPills: ["Make", "Airtable", "Resend"],
    gallery: [
      { src: scnDefPass, caption: "Defect pass-action webhook (Make) — Webhook → Airtable → Resend" },
      { src: scnDefUndo, caption: "Undo / rollback branch — Router create-vs-delete with confirmation" },
      { src: scnDefNumber, caption: "Defect number auto-numbering (Airtable automation script)" },
    ],
    client: "Part of the same 14-scenario Make.com suite, plus a reusable developer-onboarding flow.",
    challenge: "After the walkthrough, the work didn't stop. Defects needed closing out, handover status had to update, and onboarding a brand-new developer onto the platform was a manual setup every time. These post-handover tasks were tracked ad hoc and routinely slipped.",
    solution: [
      "One-tap Defect Closeout (webhook). When an inspector closes a defect from the portal, the scenario stamps it Closed Out with a timestamp and source; the UI removes the item instantly, and the write is idempotent and self-healing — if the call ever fails, the next refresh restores the true state from the database.",
      "Mark Walkthrough Complete (webhook). Resolves the logged-in inspector to a contact record so there's a full audit trail of who completed it, then flags the unit complete with a timestamp — the signal downstream stages key off.",
      "Repeatable Developer Onboarding. A 10-step flow stands up a brand-new developer client on the platform, including the webhook-secret setup that gates any live form — turning a manual setup into a repeatable process.",
      "Airtable as the source of truth. Every webhook writes back to the shared database, so the portal, the team, and the trades all see the same live state.",
    ],
    result: "Post-handover got a defined, idempotent backbone instead of ad-hoc tracking — closeouts and completions are one tap, fully attributed, and safe to retry — and onboarding a new developer became a repeatable flow rather than a from-scratch setup each time.",
  },
];

// Static image + icon mapping (can't be stored in DB)
const workflowImages: Record<string, string> = {
  "opportunity-surfacer": workflowOpportunitySurfacer,
  "smart-inbox": workflowInboxManager,
  "client-portal": workflowClientPortal,
  "claude-ops": workflowClaudeOps,
  "settlement-journey": workflowSettlementJourney,
  "walkthrough-coordination": workflowWalkthrough,
  "handover-defects": workflowHandoverDefects,
};
const iconTypes: Record<string, "funnel" | "mic" | "stack" | "sync" | "grid" | "spark"> = {
  "opportunity-surfacer": "funnel",
  "smart-inbox": "stack",
  "client-portal": "grid",
  "claude-ops": "spark",
  "settlement-journey": "funnel",
  "walkthrough-coordination": "sync",
  "handover-defects": "stack",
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
const GridIcon = () => (
  <svg width={iconSize} height={iconSize} viewBox="0 0 80 80" fill="white" opacity={0.85}>
    <rect x="16" y="16" width="22" height="22" rx="4" />
    <rect x="42" y="16" width="22" height="22" rx="4" />
    <rect x="16" y="42" width="22" height="22" rx="4" />
    <rect x="42" y="42" width="22" height="22" rx="4" />
  </svg>
);
const SparkIcon = () => (
  <svg width={iconSize} height={iconSize} viewBox="0 0 80 80" fill="white" opacity={0.85}>
    <path d="M40 8C43 30 50 37 72 40C50 43 43 50 40 72C37 50 30 43 8 40C30 37 37 30 40 8Z" />
  </svg>
);

const iconMap = { funnel: FunnelIcon, mic: MicIcon, stack: StackIcon, sync: SyncIcon, grid: GridIcon, spark: SparkIcon };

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

        {/* Real scenario screenshots (captioned gallery) */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="mt-5 space-y-5">
            <p className="uppercase font-semibold" style={{ fontSize: 12, letterSpacing: "0.08em", color: isLight ? "#b4d10d" : "#d4f53c" }}>
              Inside the build — live scenarios
            </p>
            {project.gallery.map((g, i) => (
              <figure key={i} className="m-0">
                <img
                  src={g.src}
                  alt={g.caption}
                  className="w-full rounded-lg"
                  style={{ objectFit: "contain", border: isLight ? "1px solid #d0d0d0" : "1px solid #2a2a2a", background: isLight ? "#fff" : "#0a0a0a" }}
                  loading="lazy"
                />
                <figcaption style={{ fontSize: 12.5, color: isLight ? "#555" : "#999", marginTop: 8, lineHeight: 1.5 }}>{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        )}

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
            <h4 className="font-semibold text-sm uppercase mb-2" style={{ color: isLight ? "#b4d10d" : "#d4f53c" }}>The Logic</h4>
            <p style={{ fontSize: 15, color: isLight ? "#121212" : "#aaaaaa", lineHeight: 1.75 }}>{project.logic}</p>
          </div>
          <div>
            <h4 className="font-semibold text-sm uppercase mb-2" style={{ color: isLight ? "#b4d10d" : "#d4f53c" }}>The Problem</h4>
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

  // Merge CMS data with static defaults (images + icons stay static).
  // CMS entries only apply when their id matches the code project at the same
  // index, so re-ordering or removing projects in code can never surface stale
  // database content on a mismatched card.
  const cmsProjects = getContent("projects", "list", null as any);
  const projects: Project[] = defaultProjects.map((dp, i) => {
    const cmsRaw = cmsProjects && Array.isArray(cmsProjects) ? cmsProjects[i] : null;
    const cms = cmsRaw && cmsRaw.id === dp.id ? cmsRaw : null;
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
          <motion.div variants={fadeUp}><SectionLabel label="Workflows" /></motion.div>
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
