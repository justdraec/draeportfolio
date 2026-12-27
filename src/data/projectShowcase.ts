import workflowVoiceAgent from "@/assets/workflow-voice-agent.png";
import { appMilestones, type Milestone } from "@/data/appMilestones";
import { automationsMilestones } from "@/data/automationsMilestones";
import { graphicsMilestones } from "@/data/graphicsStory";
import { motionChapters, motionHits } from "@/data/motionStory";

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
    // The Apps page opens with src/data/appDemo.ts and then the milestones, not a collage.
    shots: [],
  },
  {
    key: "automations",
    color: "#6d3bf5",
    ink: "#ffffff",
    number: "02",
    title: "Automations",
    eyebrow: "Make.com · n8n · Claude Code",
    cover: workflowVoiceAgent,
    milestones: automationsMilestones,
    // The Automations page opens with src/data/automationsDemo.ts, not a collage.
    shots: [],
  },
  {
    key: "motion",
    color: "#ff5a36",
    ink: "#ffffff",
    number: "03",
    title: "Motion",
    eyebrow: "Promo ads · affiliate reels · GTA 6 Shorts",
    cover: "/assets/videos/laundrae-walkthrough-16x9-poster.webp",
    // The Motion page shows these as a moving wall and chapters (src/data/motionStory.ts), not a collage.
    shots: [...motionHits.map((h) => h.shot), ...motionChapters.flatMap((c) => [...c.videos, ...(c.wide ?? [])])],
  },
  {
    key: "graphics",
    color: "#ffd23f",
    ink: "#1a1400",
    number: "04",
    title: "Graphics",
    eyebrow: "Brand · typography · static ads · print",
    cover: "/assets/graphics/laundrae-brand-identity.png",
    milestones: graphicsMilestones,
    // The Graphics page opens with the slides in src/data/graphicsStory.ts, not a collage.
    shots: [],
  },
];

export const findProjectShowcase = (key: string | undefined) =>
  projectShowcases.find((p) => p.key === key);
