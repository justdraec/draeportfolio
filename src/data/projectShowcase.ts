import scnPortalDashboard from "@/assets/scn-portal-dashboard.png";
import scnSettlementLetter from "@/assets/scn-settlement-letter.png";
import scnWtTrade from "@/assets/scn-walkthrough-trade-notification.png";
import workflowInbox from "@/assets/workflow-inbox-manager.png";
import workflowOpportunity from "@/assets/workflow-opportunity-surfacer.png";
import workflowClaudeOps from "@/assets/workflow-claude-ops.svg";
import workflowVoiceAgent from "@/assets/workflow-voice-agent.png";
import workflowMarketScraper from "@/assets/workflow-market-scraper.png";
import scnDefectNumbering from "@/assets/scn-defect-auto-numbering.png";
import scnDefectWebhook from "@/assets/scn-defect-pass-action-webhook.png";
import scnDefectUndo from "@/assets/scn-defect-undo-branch.png";
import scnPortalSignin from "@/assets/scn-portal-signin.png";
import scnWt24h from "@/assets/scn-walkthrough-24h-reminder.png";
import scnWt48h from "@/assets/scn-walkthrough-48h-reminder.png";
import scnWtBooking from "@/assets/scn-walkthrough-booking-confirmation.png";
import workflowClientPortal from "@/assets/workflow-client-portal.svg";
import workflowHandover from "@/assets/workflow-handover-defects.svg";
import workflowSettlement from "@/assets/workflow-settlement-journey.svg";
import workflowWalkthrough from "@/assets/workflow-walkthrough.svg";
import { appMilestones, type Milestone } from "@/data/appMilestones";
import { clipAssets, xplainedReels } from "@/data/clipAssets";
import { promoVideoAssets } from "@/data/videoAssets";
import { graphicDesignAssets } from "@/data/graphicAssets";

export interface ProjectShot {
  src: string;
  caption: string;
  /** When set, the shot plays this video once it sits in the centre of the collage. */
  videoSrc?: string;
  /** When set, the shot plays this YouTube video (privacy-enhanced embed) in the centre. */
  youtubeId?: string;
}

export interface ProjectShowcase {
  key: "apps" | "automations" | "motion" | "graphics";
  number: string;
  title: string;
  eyebrow: string;
  /** Faint background on the deck card. */
  cover: string;
  /** Card colour on the Projects deck, and the text colour that reads on it. */
  color: string;
  ink: string;
  shots: ProjectShot[];
  /** When set, this design story replaces the plain "all samples" grid. */
  milestones?: Milestone[];
}

export const projectShowcases: ProjectShowcase[] = [
  {
    key: "apps",
    color: "#00c5ad",
    ink: "#04241f",
    number: "01",
    title: "Apps",
    eyebrow: "Laundrae · Android POS on Google Play",
    cover: "/assets/apps/laundrae-dashboard-2026.webp",
    milestones: appMilestones,
    shots: [
      { src: "/assets/apps/laundrae-dashboard-2026.webp", caption: "Tablet dashboard · every load by stage" },
      { src: "/assets/apps/history/7-process.webp", caption: "Machines · washers and dryers" },
      { src: "/assets/apps/history/7-new-order.webp", caption: "New order · paid by GCash" },
      { src: "/assets/apps/history/7-business.webp", caption: "Business · sales and staff" },
      { src: "/assets/apps/history/7-shelves.webp", caption: "Pickup · tap a shelf to pack" },
      { src: "/assets/apps/history/7-phone-process.webp", caption: "Phone · machines" },
      { src: "/assets/apps/history/7-phone-business.webp", caption: "Phone · sales today" },
      { src: "/assets/apps/history/7-ticket.webp", caption: "Claim ticket" },
      { src: "/assets/apps/laundrae-website.webp", caption: "laundrae.com · product & pricing site" },
    ],
  },
  {
    key: "automations",
    color: "#6d3bf5",
    ink: "#ffffff",
    number: "02",
    title: "Automations",
    eyebrow: "Make.com · n8n · Claude Code",
    cover: workflowVoiceAgent,
    shots: [
      { src: scnPortalDashboard, caption: "Buyer & homeowner portal · Softr + Airtable" },
      { src: workflowVoiceAgent, caption: "AI lead qualifier + voice caller · Make + VAPI" },
      { src: workflowInbox, caption: "Smart Inbox Manager · n8n + RAG" },
      { src: workflowOpportunity, caption: "Opportunity Surfacer · n8n + Pinecone" },
      { src: workflowMarketScraper, caption: "Website scraper & lead engine · Make + Apify" },
      { src: scnSettlementLetter, caption: "Settlement letter dispatch · Make.com" },
      { src: scnWtTrade, caption: "6 PM trade defect dispatch · Make.com" },
      { src: workflowClaudeOps, caption: "Claude Code AI ops layer · 8 subagents" },
      { src: workflowSettlement, caption: "Settlement journey · 14-scenario Make.com map" },
      { src: workflowWalkthrough, caption: "Walkthrough booking flow · Make.com" },
      { src: scnWtBooking, caption: "Walkthrough booking confirmation · auto email" },
      { src: scnWt48h, caption: "48-hour walkthrough reminder · Make.com" },
      { src: scnWt24h, caption: "24-hour walkthrough reminder · Make.com" },
      { src: workflowHandover, caption: "Handover & defects flow · Make.com" },
      { src: scnDefectNumbering, caption: "Defect auto-numbering · Airtable + Make" },
      { src: scnDefectWebhook, caption: "Defect pass action · webhook router" },
      { src: scnDefectUndo, caption: "Defect undo branch · error-safe rollback" },
      { src: workflowClientPortal, caption: "Client portal data flow · Softr + Airtable" },
      { src: scnPortalSignin, caption: "Portal sign-in · magic link" },
    ],
  },
  {
    key: "motion",
    color: "#ff5a36",
    ink: "#ffffff",
    number: "03",
    title: "Motion",
    eyebrow: "Promo ads · affiliate reels · GTA 6 Shorts",
    cover: "/assets/videos/laundrae-walkthrough-16x9-poster.webp",
    // The collage shows the first 10, so they mix all three kinds of work; the grid below lists all.
    shots: interleave<ProjectShot>(
      [...promoVideoAssets]
        .sort((a, b) => (a.format === b.format ? 0 : a.format === "16:9" ? -1 : 1))
        .map((v) => ({ src: v.posterUrl ?? "", caption: `Laundrae · ${v.title}`, videoSrc: v.videoSources?.mp4 })),
      xplainedReels.map((r) => ({
        src: `/assets/videos/xplained/xplained-${r.slug}-poster.webp`,
        caption: `Xplained affiliate reel · ${r.product}`,
        videoSrc: `/assets/videos/xplained/xplained-${r.slug}.mp4`,
      })),
      clipAssets.map((c) => ({
        src: `/assets/clips/clip-${c.slug}.webp`,
        caption: `GTA 6 Short · "${c.hook}" · Foltyn campaign (Whop)${c.views ? ` · ${c.views}` : ""}`,
        youtubeId: c.youtubeId,
      })),
    ),
  },
  {
    key: "graphics",
    color: "#ffd23f",
    ink: "#1a1400",
    number: "04",
    title: "Graphics",
    eyebrow: "Brand · typography · static ads · print",
    cover: "/assets/graphics/laundrae-brand-identity.png",
    shots: [
      ...graphicDesignAssets.map((g) => ({ src: g.imageUrl ?? "", caption: g.title })),
      { src: "/assets/graphics/xplained-fb-cover.webp", caption: "Xplained Facebook cover · \"Learn it before you Buy it\"" },
      { src: "/assets/graphics/xplained-profile.webp", caption: "Xplained mascot logo" },
      { src: "/assets/graphics/disclipper-banner.webp", caption: "Disclipper YouTube channel banner · GTA 6 Shorts" },
      { src: "/assets/clips/clip-gps.webp", caption: "Shorts thumbnail · bold hook type" },
      { src: "/assets/clips/clip-banana.webp", caption: "Shorts thumbnail · bold hook type" },
      { src: "/assets/clips/clip-jet.webp", caption: "Shorts thumbnail · bold hook type" },
      { src: "/assets/clips/clip-robpay.webp", caption: "Shorts thumbnail · bold hook type" },
    ],
  },
];

/** Takes one from each list in turn, so a mixed set leads. */
function interleave<T>(...lists: T[][]): T[] {
  const out: T[] = [];
  for (let i = 0; i < Math.max(...lists.map((l) => l.length)); i++) lists.forEach((l) => l[i] && out.push(l[i]));
  return out;
}

export const findProjectShowcase = (key: string | undefined) =>
  projectShowcases.find((p) => p.key === key);
