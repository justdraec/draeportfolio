import { clipAssets, xplainedReels } from "@/data/clipAssets";
import type { ProjectShot } from "@/data/projectShowcase";
import { promoVideoAssets } from "@/data/videoAssets";

export interface MotionChapter {
  title: string;
  /** One plain line on what the videos are. */
  line: string;
  /** Upright videos. The first is shown large. */
  videos: ProjectShot[];
  /** Widescreen videos, in their own row. */
  wide?: ProjectShot[];
}

/** A video with 100K+ views, shown big above the chapters. */
export interface MotionHit {
  /** Big ones get a full row each; small ones share a row. */
  size: "big" | "small";
  headline: string[];
  line: string;
  stats: { value: string; label: string }[];
  shot: ProjectShot;
  /** Short silent moment that plays beside the numbers. */
  loop: string;
}

export interface MotionInsights {
  headline: string[];
  line: string;
  /** Total views so far at the end of each day in December. */
  days: { day: number; total: number }[];
  /** Videos marked on the chart, by the day they were posted. */
  marks: { day: number; label: string }[];
  stats: { value: string; label: string }[];
}

/** Short silent moments for the moving wall. Drae's own work only: creators' footage is never hosted here. */
export const motionLoops = ["kama", "ticket", "surge", "owners", "stub", "bulb", "shops", "pos", "camping", "bank", "duyan"].map((name) => ({
  poster: `/assets/videos/motion/loops/${name}.webp`,
  src: `/assets/videos/motion/loops/${name}.mp4`,
}));

const ad = (name: string, caption: string): ProjectShot => ({
  src: `/assets/videos/motion/laundrae-${name}-poster.webp`,
  videoSrc: `/assets/videos/motion/laundrae-${name}.mp4`,
  caption,
});

const earlierAd = (id: string, caption: string): ProjectShot => {
  const video = promoVideoAssets.find((v) => v.id === id);
  return { src: video?.posterUrl ?? "", videoSrc: video?.videoSources?.mp4, caption };
};

const xplained = (slug: string, caption: string): ProjectShot => ({
  src: `/assets/videos/xplained/xplained-${slug}-poster.webp`,
  videoSrc: `/assets/videos/xplained/xplained-${slug}.mp4`,
  caption,
});

/**
 * The Xplained page's own Facebook insights, read on 30 Dec 2026 (total views at the end of each day).
 * Typed in by hand: update them, and the counts in motionHits, at the next big milestone.
 */
export const motionInsights: MotionInsights = {
  headline: ["5M views", "in 18 days"],
  line: "From my first post on 12 December. Every video made by me, with 3D and AI.",
  days: [
    { day: 12, total: 484 },
    { day: 13, total: 5342 },
    { day: 14, total: 6531 },
    { day: 15, total: 11583 },
    { day: 16, total: 25916 },
    { day: 17, total: 31557 },
    { day: 18, total: 45308 },
    { day: 19, total: 91869 },
    { day: 20, total: 151483 },
    { day: 21, total: 209692 },
    { day: 22, total: 227210 },
    { day: 23, total: 237380 },
    { day: 24, total: 241995 },
    { day: 25, total: 252701 },
    { day: 26, total: 2178998 },
    { day: 27, total: 2789900 },
    { day: 28, total: 4363356 },
    { day: 29, total: 5035401 },
  ],
  marks: [
    { day: 25, label: "Hammock video" },
    { day: 28, label: "Bed on wheels" },
  ],
  stats: [
    { value: "1M", label: "views longer than a minute" },
    { value: "99%", label: "of views from people who didn’t follow me yet" },
    { value: "16.7K", label: "followers" },
  ],
};

/** The videos past 100K views, from the same insights. */
export const motionHits: MotionHit[] = [
  {
    size: "big",
    headline: ["2.5M views", "in 5 days"],
    line: "You just wanted a nap in a hammock. A minute later you own a house, and a goat is asleep in your spot.",
    stats: [
      { value: "1.9M", label: "people reached" },
      { value: "3.4K", label: "new followers" },
    ],
    shot: xplained("duyan-sa-bundok", "Duyan sa Bundok"),
    loop: "/assets/videos/motion/loops/duyan-feature.mp4",
  },
  {
    size: "big",
    headline: ["2.1M views", "in 2 days"],
    line: "Put wheels on your bed and get to work without getting up. The goat drives. Too bad it’s Sunday.",
    stats: [
      { value: "1.5M", label: "people reached" },
      { value: "2.1K", label: "new followers" },
    ],
    shot: xplained("kamang-de-gulong", "Kamang de-gulong"),
    loop: "/assets/videos/motion/loops/kama-feature.mp4",
  },
  {
    size: "small",
    headline: ["121K views"],
    line: "A breath of fresh air turns into a whole bedroom up a tree.",
    stats: [{ value: "102K", label: "people reached" }],
    shot: xplained("camping-sa-puno", "Camping sa Puno"),
    loop: "/assets/videos/motion/loops/camping-feature.mp4",
  },
  {
    size: "small",
    headline: ["118K views"],
    line: "Full bars in the living room, one bar in bed. Here’s why.",
    stats: [{ value: "109K", label: "people reached" }],
    shot: xplained("wifi-extender", "WiFi extender"),
    loop: "/assets/videos/motion/loops/wifi-feature.mp4",
  },
];

export const motionChapters: MotionChapter[] = [
  {
    title: "Ads for my own app",
    line: "Laundrae is my app, so I made its ads too, from a 3D film to AI actors.",
    videos: [
      ad("ticket-3d", "One ticket's trip through the shop, in 3D"),
      ad("two-owners", "Two shop owners talk, played by AI actors"),
      ad("two-shops", "Two laundry shops, one with a system"),
      ad("pos-ad", "The drawer is short ₱500"),
      ad("claim-stub", "Claim stub reel"),
      ad("features-ad", "Six things the app does"),
      ad("google-play-ad", "Now on Google Play"),
      ad("three-questions", "Three questions for shop owners"),
      earlierAd("laundrae-fb-hook-ad", "Where is my laundry?"),
      earlierAd("laundrae-counter-demo", "How to take a new order"),
      earlierAd("laundrae-owner-monitoring", "How to check today's sales"),
    ],
    wide: [
      ad("showreel", "Laundrae showreel"),
      earlierAd("laundrae-taglish-onboarding", "From drop-off to pickup"),
      earlierAd("laundrae-website-launch", "Website launch video"),
    ],
  },
  {
    title: "Explainers that sell",
    line: "Xplained shows how a gadget works before you buy it, in Taglish.",
    // The 3D power bank reel leads; the rest keep their order. The WiFi extender is shown big above.
    videos: xplainedReels
      .filter((r) => r.slug !== "wifi-extender")
      .sort((a, b) => Number(b.slug === "power-bank") - Number(a.slug === "power-bank"))
      .map((r) => xplained(r.slug, r.product)),
  },
  {
    title: "Gaming Shorts",
    line: "GTA 6 moments cut into YouTube Shorts for Foltyn's clipping campaign on Whop.",
    videos: clipAssets.map((c) => ({
      src: `/assets/clips/clip-${c.slug}.webp`,
      youtubeId: c.youtubeId,
      caption: c.views ? `${c.hook} · ${c.views}` : c.hook,
    })),
  },
];
