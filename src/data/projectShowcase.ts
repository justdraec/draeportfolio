import workflowVoiceAgent from "@/assets/workflow-voice-agent.png";
import { appMilestones, type Milestone } from "@/data/appMilestones";
import { automationsMilestones } from "@/data/automationsMilestones";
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
