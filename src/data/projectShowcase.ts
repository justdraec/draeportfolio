import scnPortalDashboard from "@/assets/scn-portal-dashboard.png";
import scnSettlementLetter from "@/assets/scn-settlement-letter.png";
import scnWtTrade from "@/assets/scn-walkthrough-trade-notification.png";
import workflowInbox from "@/assets/workflow-inbox-manager.png";
import workflowOpportunity from "@/assets/workflow-opportunity-surfacer.png";
import workflowClaudeOps from "@/assets/workflow-claude-ops.svg";
import workflowVoiceAgent from "@/assets/workflow-voice-agent.png";
import workflowMarketScraper from "@/assets/workflow-market-scraper.png";
import { promoVideoAssets } from "@/data/videoAssets";
import { graphicDesignAssets } from "@/data/graphicAssets";

export interface ProjectShot {
  src: string;
  caption: string;
  /** When set, the shot plays this video once it sits in the centre of the collage. */
  videoSrc?: string;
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
    shots: [
      { src: "/assets/apps/laundrae-dashboard-2026.webp", caption: "Tablet dashboard · every load by stage" },
      { src: "/assets/apps/laundrae-website.webp", caption: "laundrae.com · product & pricing site" },
      { src: "/assets/apps/laundrae-new-order.webp", caption: "New Order · weight & auto-rate" },
      { src: "/assets/apps/laundrae-process.webp", caption: "Process · machine queue" },
      { src: "/assets/apps/laundrae-phone-process.webp", caption: "Phone layout · dryers" },
      { src: "/assets/apps/laundrae-pickup.webp", caption: "Pickup · shelf lookup & QR release" },
      { src: "/assets/graphics/laundrae-profit-screen-post.png", caption: "Owner profit view" },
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
    ],
  },
  {
    key: "motion",
    color: "#ff5a36",
    ink: "#ffffff",
    number: "03",
    title: "Motion",
    eyebrow: "Promo videos · reels · walkthroughs",
    cover: "/assets/videos/laundrae-walkthrough-16x9-poster.webp",
    // Landscape walkthrough leads; the vertical ads follow.
    shots: [...promoVideoAssets]
      .sort((a, b) => (a.format === b.format ? 0 : a.format === "16:9" ? -1 : 1))
      .map((v) => ({
        src: v.posterUrl ?? "",
        caption: `${v.title} · ${v.format}`,
        videoSrc: v.videoSources?.mp4,
      })),
  },
  {
    key: "graphics",
    color: "#ffd23f",
    ink: "#1a1400",
    number: "04",
    title: "Graphics",
    eyebrow: "Brand · typography · static ads · print",
    cover: "/assets/graphics/laundrae-brand-identity.png",
    shots: graphicDesignAssets.map((g) => ({ src: g.imageUrl ?? "", caption: g.title })),
  },
];

export const findProjectShowcase = (key: string | undefined) =>
  projectShowcases.find((p) => p.key === key);
