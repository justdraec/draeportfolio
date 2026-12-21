import workflowInboxManager from "@/assets/workflow-inbox-manager.png";
import workflowOpportunitySurfacer from "@/assets/workflow-opportunity-surfacer.png";
import workflowClientPortal from "@/assets/workflow-client-portal.svg";
import workflowClaudeOps from "@/assets/workflow-claude-ops.svg";
import workflowSettlementJourney from "@/assets/workflow-settlement-journey.svg";
import workflowWalkthrough from "@/assets/workflow-walkthrough.svg";
import workflowHandoverDefects from "@/assets/workflow-handover-defects.svg";
import workflowVoiceAgent from "@/assets/workflow-voice-agent.png";
import workflowMarketScraper from "@/assets/workflow-market-scraper.png";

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

export type AutomationPlatform = "Make.com" | "n8n" | "Claude Code";

export interface SuiteModule {
  id: string;
  tabLabel: string;
  title: string;
  outcome: string;
  logic: string;
  workflowImage: string;
  solution: string[];
  screenshots: { src: string; caption: string }[];
}

export interface AutomationCaseStudy {
  id: string;
  platform: AutomationPlatform;
  tag: string;
  title: string;
  outcome: string;
  client: string;
  logic: string;
  challenge: string;
  solution: string[];
  result: string;
  workflowImage: string;
  techPills: string[];
}

export const flagshipAutomationSuite = {
  id: "homebuilder-settlement-suite",
  platform: "Make.com" as AutomationPlatform,
  eyebrow: "Make.com · 14 Scenarios · Softr + Airtable + Resend",
  title: "End-to-End Homebuilder & Settlement Ops Suite",
  outcome: "68 trade emails across 8 trades & 13 units in ~140s · 24/7 buyer self-serve portal",
  client:
    "A New Zealand residential property developer delivering a multi-lot coastal housing development (NDA).",
  techPills: ["Make.com", "Airtable", "Softr", "Resend", "Webhooks"],
  summary:
    "Bundled 4 interconnected systems into one idempotent operational backbone—from buyer onboarding and settlement milestones to walkthrough booking, 48h/24h reminders, trade defect dispatch, and post-handover closeouts.",
  challenge:
    "Every buyer's journey lived across disconnected spreadsheets and email threads. The team handled constant status-chasing calls, manual settlement letters, double-booked walkthroughs, and ad-hoc defect tracking with trades.",
  result:
    "Replaced manual coordination with a 24/7 stage-aware portal and 14 guarded Make.com scenarios. In live production, trade dispatch sent 68 branded emails across 8 trades and 13 units in ~140 seconds with zero duplicate sends or bookings.",
  modules: [
    {
      id: "client-portal",
      tabLabel: "Buyer Portal",
      title: "Buyer & Homeowner Portal (Softr + Airtable)",
      outcome: "Manual buyer updates → 24/7 stage-aware self-serve portal",
      logic:
        "One Airtable record per buyer drives a stage-aware Softr portal: pre-settlement buyers see build progress and a countdown, then flip automatically to a homeowner manual + defect reporter upon settlement.",
      workflowImage: workflowClientPortal,
      solution: [
        "Secure per-buyer portal in Softr backed by relational Airtable tables (projects, units, buyers, milestones, documents).",
        "Categorized Self-Serve Document Center (Settlement, Legal, Construction, Handover, Walkthrough).",
        "Strict row-level privacy isolation so every household sees only its own unit and documents.",
      ],
      screenshots: [
        {
          src: scnPortalDashboard,
          caption: "Buyer dashboard — live build step, documents, and walkthrough status synced by Make.com.",
        },
        {
          src: scnPortalSignin,
          caption: "Branded buyer sign-in portal with strict per-household data isolation.",
        },
      ],
    },
    {
      id: "settlement-journey",
      tabLabel: "Settlement",
      title: "Settlement Journey Automation",
      outcome: "Manual milestone follow-ups → idempotent automated pipeline",
      logic:
        "Every email triggers on a record state transition gated by an 'already sent' flag and delivery verification—guaranteeing each buyer receives milestone updates once and only once.",
      workflowImage: workflowSettlementJourney,
      solution: [
        "Instant onboarding provisioning and welcome countdown the moment a buyer goes unconditional.",
        "Daily scheduled Settlement Letter dispatch (6 weeks out) with duplicate-send protection.",
        "10-day reminder trigger and Settlement-Day cascade updating all unit milestones and firing one team alert.",
      ],
      screenshots: [
        {
          src: scnSettlementLetter,
          caption: "Settlement Letter Make.com scenario — scheduled Airtable lookup branching into personalized Resend emails.",
        },
      ],
    },
    {
      id: "walkthrough-coordination",
      tabLabel: "Walkthroughs",
      title: "Walkthrough & Trade Coordination",
      outcome: "Manual booking & trade emails → self-running scheduler + 140s batch dispatch",
      logic:
        "Booking records act as the single source of truth. Webhooks confirm with .ics calendar attachments, scheduled timers send 48h/24h reminders, and 6pm runs group open defects by trade.",
      workflowImage: workflowWalkthrough,
      solution: [
        "Instant Booking Confirmation webhook writing to Airtable and attaching Google/Outlook/Apple .ics invites.",
        "48-hour & 24-hour scheduled reminders with joint-owner support and sent-flag guards.",
        "Self-service reschedule with 12-hour cutoff and atomic old-slot release.",
        "6am principal run-sheet + 6pm trade defect dispatch (68 emails across 8 trades & 13 units in ~140s).",
      ],
      screenshots: [
        { src: scnWtBooking, caption: "Booking Confirmation webhook — live Make.com execution log." },
        { src: scnWt48, caption: "48-hour walkthrough reminder scenario with duplicate-send guard." },
        { src: scnWt24, caption: "24-hour walkthrough reminder scenario." },
        { src: scnWtTrade, caption: "Daily 6pm trade notification grouping open defects by trade and unit." },
      ],
    },
    {
      id: "handover-defects",
      tabLabel: "Handover & Defects",
      title: "Handover, Defects & Developer Onboarding",
      outcome: "Ad-hoc closeouts → 1-tap audited webhooks & repeatable onboarding",
      logic:
        "Every inspector tap fires an idempotent, self-healing webhook back to Airtable with actor attribution and undo/rollback branching so state never corrupts.",
      workflowImage: workflowHandoverDefects,
      solution: [
        "One-tap Defect Closeout webhook with timestamp, inspector attribution, and rollback branch.",
        "Walkthrough Complete webhook resolving the logged-in inspector to an audit trail.",
        "10-step Developer Onboarding flow automating webhook-secret setup for new developments.",
      ],
      screenshots: [
        { src: scnDefPass, caption: "Defect pass-action webhook (Make) — Webhook → Airtable → Resend." },
        { src: scnDefUndo, caption: "Undo / rollback branch — Router create-vs-delete with confirmation." },
        { src: scnDefNumber, caption: "Defect number auto-numbering Airtable automation script." },
      ],
    },
  ] satisfies SuiteModule[],
};

export const standaloneAutomations: AutomationCaseStudy[] = [
  {
    id: "opportunity-surfacer",
    platform: "n8n",
    tag: "n8n · Lead Gen RAG Agent",
    title: "Opportunity Surfacer RAG Agent",
    outcome: "3–4 hrs/day manual LinkedIn research → 0 hrs/day pre-vetted CRM leads",
    client:
      "A creative staffing and talent agency placing design, marketing, and content professionals.",
    logic:
      "Lead-finding is a daily filtering problem, not a scrolling problem. Scrape broadly on schedule, deduplicate against past runs, and let a Pinecone-backed qualifier score every role against strict criteria.",
    challenge:
      "The recruiting team spent 3–4 hours daily scrolling job boards to find niche creative roles matching title, seniority, and salary requirements—missing leads whenever bandwidth dipped.",
    solution: [
      "Scheduled Daily Scraping: n8n triggers Apify's LinkedIn Job Scraper across creative industry categories.",
      "Normalization & Deduplication: Cleans raw posts and checks against prior records to prevent CRM clutter.",
      "AI Qualifier Agent: OpenAI evaluates title relevance, seniority, salary band, and creative fit.",
      "Pinecone RAG Memory: Stores past qualified and rejected roles so qualification accuracy compounds over time.",
      "Google Sheets CRM Delivery: Pushes ready-to-act leads with score, salary, URL, and qualification reasoning.",
    ],
    result:
      "Reduced daily manual sourcing from 3–4 hours to zero. The team opens a fresh, pre-scored shortlist every morning and spends time placing talent instead of hunting posts.",
    workflowImage: workflowOpportunitySurfacer,
    techPills: ["n8n", "Apify", "Pinecone", "OpenAI", "Sheets"],
  },
  {
    id: "smart-inbox",
    platform: "n8n",
    tag: "n8n · Operations & Email AI",
    title: "Smart Inbox Manager",
    outcome: "160+ emails/day & 3+ hrs triage → under 30 min · 25 hrs/week saved",
    client:
      "ScottGrowthStrategies — GTM systems consultancy serving MSPs, IT firms, and SaaS teams.",
    logic:
      "Model an executive assistant: classify incoming intent into 4 priority tiers using RAG history, then pre-draft High-Priority replies trained on the founder's own Sent folder.",
    challenge:
      "160+ daily emails buried hot prospect inquiries under newsletters and vendor noise, costing 3+ hours a day and slowing response times on active deals.",
    solution: [
      "Continuous Outlook Monitoring: n8n ingests new emails in real time.",
      "4-Tier AI Classification: Routes messages into High Priority, Medium, Low, or No Action folders automatically.",
      "RAG Context Memory: Retrieves prior classified threads so routing decisions align with past judgment.",
      "Voice-Matched Drafts: Generates ready-to-send replies for High-Priority prospects trained on Scott's Sent emails.",
    ],
    result:
      "Cut inbox management from 3+ hours/day to under 30 minutes—saving 25 hours every week while ensuring zero high-value prospect inquiries slip through.",
    workflowImage: workflowInboxManager,
    techPills: ["n8n", "Outlook", "OpenAI", "RAG"],
  },
  {
    id: "claude-ops",
    platform: "Claude Code",
    tag: "Claude Code · AI Delivery Layer",
    title: "Claude Code AI Ops Layer",
    outcome: "Hours of recurring delivery overhead → single-command deterministic agents",
    client: "Internal delivery operating system built for solo multi-week client engagements.",
    logic:
      "Treat delivery overhead as software, not willpower. Turn schema validation, SOP writing, pre-flight checks, client comms, and time-logging into dedicated SOP-backed subagents.",
    challenge:
      "Running a 14-scenario client build solo meant constant operational drag: checking live Airtable schemas, writing contract SOPs, verifying flows before launch, and drafting status updates.",
    solution: [
      "8 Specialized Subagents & 7 Slash Commands built inside Claude Code, each bound to a written SOP.",
      "Automation Architect & Schema Governor validating every Make.com build against live Airtable fields.",
      "SOP Author & Work Verifier automating contract documentation and pre-flight QA gates.",
      "Daily Check-in, Stakeholder Comms & Timesheet Logger maintaining transparent delivery tracking.",
    ],
    result:
      "Compressed hours of weekly delivery admin into single deterministic commands, keeping solo builds documented, verified, and on schedule.",
    workflowImage: workflowClaudeOps,
    techPills: ["Claude Code", "Make", "Airtable", "Notion"],
  },
  {
    id: "voice-agent",
    platform: "Make.com",
    tag: "Make.com · AI Voice Lead Qualifier",
    title: "AI Lead Qualifier + Voice Caller",
    outcome: "5+ hr lead response time → an AI qualification call within seconds",
    client:
      "Personal proof-of-concept for service businesses that qualify inbound leads by phone.",
    logic:
      "The deal is usually lost in the gap between a form fill and the first call. Close the gap with an instant voice call, then turn the transcript into structured CRM data.",
    challenge:
      "Inbound leads waited hours for a first call, and reps spent the first half of every call just collecting basic qualification details.",
    solution: [
      "Instant Trigger: Make.com watches new Airtable leads the moment a form is submitted.",
      "AI Voice Call via VAPI: a voice agent calls the lead within seconds and runs a natural qualification script.",
      "Structured Qualification: probes pain points, scope of work, and budget, adapting follow-ups to each answer.",
      "Post-Call Intelligence: OpenAI extracts fields, scores the lead, and writes a short call summary.",
      "Outcome Routing: Interested / Not Interested / No Answer branches update Airtable, send a Gmail follow-up, or alert the team on Slack.",
    ],
    result:
      "Every new inquiry gets a call within seconds and arrives in the CRM pre-scored and summarized, so reps start each conversation with context instead of a blank form.",
    workflowImage: workflowVoiceAgent,
    techPills: ["Make", "VAPI", "OpenAI", "Airtable", "Slack"],
  },
  {
    id: "website-scraper",
    platform: "Make.com",
    tag: "Make.com · Lead Gen Scraper",
    title: "Website Scraper & Lead Engine",
    outcome: "A full day of manual prospecting → an enriched, AI-scored list every 15 minutes",
    client:
      "Personal prospecting tool targeting home-remodeling businesses with no AI or automation in place.",
    logic:
      "Prospecting is a filtering job. Crawl broadly, normalize everything into one schema, and let an AI rubric decide who is worth contacting and why.",
    challenge:
      "Finding the right outreach targets meant hours of browsing directories, opening websites one by one, and copy-pasting contact details into a spreadsheet.",
    solution: [
      "Scheduled Crawling: runs every 15 minutes, pulling search queries from Sheets and launching Apify actors.",
      "Extraction & Enrichment: business name, website, email, phone, category, and size signals in one consistent schema.",
      "AI Qualification: OpenAI scores each business against an ideal-customer rubric and returns JSON reasoning.",
      "Pipeline Delivery: qualified leads, scores, and a suggested outreach angle land in Google Sheets; exhausted queries are marked done.",
    ],
    result:
      "Turned a full day of manual research into a self-running, deduplicated prospect list that became the base of the outbound strategy.",
    workflowImage: workflowMarketScraper,
    techPills: ["Make", "Apify", "OpenAI", "Sheets"],
  },
];
