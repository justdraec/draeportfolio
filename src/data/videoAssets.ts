export type VideoFormat = "9:16" | "16:9";

export interface PromoVideoAsset {
  id: string;
  title: string;
  format: VideoFormat;
  goalTag: string;
  toolsUsed: string[];
  duration: string;
  hookLine: string;
  summary: string;
  expectedFilename: string;
  posterUrl?: string;
  videoSources?: {
    mp4?: string;
    webm?: string;
  };
  embedUrl?: string;
}

export const promoVideoAssets: PromoVideoAsset[] = [
  {
    id: "laundrae-fb-hook-ad",
    title: "Laundrae — 'Kanino, Nasaan Na, Bayad Na?' Hook Ad",
    format: "9:16",
    goalTag: "Facebook Ad · Hook & Problem",
    toolsUsed: ["Meta Ads Creative", "CapCut", "Laundrae Screen Capture"],
    duration: "0:22",
    hookLine: "Alam mo kung kanino, nasaan na, at bayad na?",
    summary:
      "Fast-paced vertical Meta ad contrasting chaotic paper logbooks with instant Laundrae shelf and payment tracking for Philippine laundry owners.",
    expectedFilename: "public/assets/videos/laundrae-fb-hook-ad.mp4",
    posterUrl: "/assets/videos/laundrae-fb-hook-ad-poster.webp",
    videoSources: {
      mp4: "/assets/videos/laundrae-fb-hook-ad.mp4",
    },
  },
  {
    id: "laundrae-counter-demo",
    title: "New Order Counter-to-Ticket Guide Reel",
    format: "9:16",
    goalTag: "App Demo Reel · Product Showcase",
    toolsUsed: ["Android Capture", "CapCut", "Motion Captions"],
    duration: "0:47",
    hookLine: "Receive → Weigh → Wash/Dry/Fold → Shelve → Claim QR",
    summary:
      "Compact vertical walkthrough showing staff selecting services, confirming load weight, auto-computing totals, and issuing a QR claim ticket.",
    expectedFilename: "public/assets/videos/laundrae-counter-demo.mp4",
    posterUrl: "/assets/videos/laundrae-counter-demo-poster.webp",
    videoSources: {
      mp4: "/assets/videos/laundrae-counter-demo.mp4",
    },
  },
  {
    id: "laundrae-owner-monitoring",
    title: "Track Sales & Staff Without Being at the Shop",
    format: "9:16",
    goalTag: "Facebook Ad · Owner Peace of Mind",
    toolsUsed: ["Reels / TikTok Cut", "CapCut", "Direct-Response Copy"],
    duration: "0:35",
    hookLine: "Daily profit, expenses & staff PIN logs on your phone.",
    summary:
      "Problem-agitate-solve reel speaking to multi-tasking shop owners who want drawer accountability and live cloud sync even from home.",
    expectedFilename: "public/assets/videos/laundrae-owner-monitoring.mp4",
    posterUrl: "/assets/videos/laundrae-owner-monitoring-poster.webp",
    videoSources: {
      mp4: "/assets/videos/laundrae-owner-monitoring.mp4",
    },
  },
  {
    id: "laundrae-taglish-onboarding",
    title: "Counter-to-Pickup Full App Walkthrough",
    format: "16:9",
    goalTag: "16:9 Product Walkthrough",
    toolsUsed: ["Screen Recording", "UI Motion", "Web & Play Store"],
    duration: "0:35",
    hookLine: "Every wash, dry, fold, and claim step visible in one screen.",
    summary:
      "Widescreen product walkthrough showing real Laundrae tablet counter screens—intake, active machine timers, QR tickets, and shelf pickup release.",
    expectedFilename: "public/assets/videos/laundrae-walkthrough-16x9.mp4",
    posterUrl: "/assets/videos/laundrae-walkthrough-16x9-poster.webp",
    videoSources: {
      webm: "/assets/videos/laundrae-walkthrough-16x9.webm",
      mp4: "/assets/videos/laundrae-walkthrough-16x9.mp4",
    },
  },
  {
    id: "laundrae-website-launch",
    title: "laundrae.com Product & Pricing Launch Cut",
    format: "16:9",
    goalTag: "Launch Teaser · Web & Play Store",
    toolsUsed: ["Motion UI", "Product Storytelling", "Web Capture"],
    duration: "0:17",
    hookLine: "Run your laundry shop in one place — offline-first Android POS.",
    summary:
      "Fast widescreen launch cut introducing Laundrae on Google Play and laundrae.com with offline-first counter control and cloud owner monitoring.",
    expectedFilename: "public/assets/videos/laundrae-launch-16x9.mp4",
    posterUrl: "/assets/videos/laundrae-launch-16x9-poster.webp",
    videoSources: {
      webm: "/assets/videos/laundrae-launch-16x9.webm",
      mp4: "/assets/videos/laundrae-launch-16x9.mp4",
    },
  },
];
