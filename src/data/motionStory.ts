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

/** Short silent moments for the moving wall. Drae's own work only: creators' footage is never hosted here. */
export const motionLoops = ["ticket", "bank", "owners", "stub", "bulb", "shops", "surge", "pos"].map((name) => ({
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
    // The 3D power bank reel leads; the rest keep their order.
    videos: [...xplainedReels]
      .sort((a, b) => Number(b.slug === "power-bank") - Number(a.slug === "power-bank"))
      .map((r) => ({
        src: `/assets/videos/xplained/xplained-${r.slug}-poster.webp`,
        videoSrc: `/assets/videos/xplained/xplained-${r.slug}.mp4`,
        caption: r.product,
      })),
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
