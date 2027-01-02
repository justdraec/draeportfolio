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
  /** Total views so far at the end of each day, dated like "12 Dec". */
  days: { date: string; total: number }[];
  /** Videos marked on the chart, by the day they were posted. */
  marks: { date: string; label: string }[];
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
 * The Xplained page's own Facebook insights, read on 2 Jan 2027 (total views at the end of each day).
 * Typed in by hand: update them, and the counts in motionHits, at the next big milestone.
 */
export const motionInsights: MotionInsights = {
  headline: ["6.6M views", "in 21 days"],
  line: "From my first post on 12 December. Every video made by me, with 3D and AI.",
  days: [
    { date: "12 Dec", total: 484 },
    { date: "13 Dec", total: 5342 },
    { date: "14 Dec", total: 6531 },
    { date: "15 Dec", total: 11583 },
    { date: "16 Dec", total: 25916 },
    { date: "17 Dec", total: 31557 },
    { date: "18 Dec", total: 45308 },
    { date: "19 Dec", total: 91869 },
    { date: "20 Dec", total: 151484 },
    { date: "21 Dec", total: 209694 },
    { date: "22 Dec", total: 227212 },
    { date: "23 Dec", total: 237382 },
    { date: "24 Dec", total: 241999 },
    { date: "25 Dec", total: 252705 },
    { date: "26 Dec", total: 2179271 },
    { date: "27 Dec", total: 2790401 },
    { date: "28 Dec", total: 4364707 },
    { date: "29 Dec", total: 5039039 },
    { date: "30 Dec", total: 5496554 },
    { date: "31 Dec", total: 6299595 },
    { date: "1 Jan", total: 6684262 },
  ],
  marks: [
    { date: "25 Dec", label: "Hammock video" },
    { date: "28 Dec", label: "Bed on wheels" },
  ],
  stats: [
    { value: "1.2M", label: "views longer than a minute" },
    { value: "99%", label: "of views from people who didn’t follow me yet" },
    { value: "21K", label: "followers" },
  ],
};

/** The videos past 100K views, from the same insights, most viewed first. */
export const motionHits: MotionHit[] = [
  {
    size: "big",
    headline: ["3M views", "in 5 days"],
    line: "Put wheels on your bed and get to work without getting up. The goat drives. Too bad it’s Sunday.",
    stats: [
      { value: "2.1M", label: "people reached" },
      { value: "3K", label: "new followers" },
    ],
    shot: xplained("kamang-de-gulong", "Kamang de-gulong"),
    loop: "/assets/videos/motion/loops/kama-feature.mp4",
  },
  {
    size: "big",
    headline: ["2.8M views", "in 8 days"],
    line: "You just wanted a nap in a hammock. A minute later you own a house, and a goat is asleep in your spot.",
    stats: [
      { value: "2.1M", label: "people reached" },
      { value: "3.8K", label: "new followers" },
    ],
    shot: xplained("duyan-sa-bundok", "Duyan sa Bundok"),
    loop: "/assets/videos/motion/loops/duyan-feature.mp4",
  },
  {
    size: "small",
    headline: ["267K views"],
    line: "A breath of fresh air turns into a whole bedroom up a tree.",
    stats: [{ value: "229K", label: "people reached" }],
    shot: xplained("camping-sa-puno", "Camping sa Puno"),
    loop: "/assets/videos/motion/loops/camping-feature.mp4",
  },
  {
    size: "small",
    headline: ["119K views"],
    line: "Full bars in the living room, one bar in bed. Here’s why.",
    stats: [{ value: "109K", label: "people reached" }],
    shot: xplained("wifi-extender", "WiFi extender"),
    loop: "/assets/videos/motion/loops/wifi-feature.mp4",
  },
  {
    size: "small",
    headline: ["115K views"],
    line: "Plugged in for ages, still at 35%. It’s not your battery.",
    stats: [{ value: "105K", label: "people reached" }],
    shot: xplained("fast-charger", "Fast charger"),
    loop: "/assets/videos/motion/loops/charger-feature.mp4",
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
    // The 3D power bank reel leads; the rest keep their order. The 100K+ ones are shown above.
    videos: xplainedReels
      .filter((r) => !["wifi-extender", "fast-charger"].includes(r.slug))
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
