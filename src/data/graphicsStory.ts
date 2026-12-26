import type { Milestone, MilestoneShot } from "@/data/appMilestones";

const at = (src: string, width: number, height: number, caption: string): MilestoneShot => ({ src, width, height, caption });
const shot = (name: string, width: number, height: number, caption: string) =>
  at(`/assets/graphics/story/${name}.webp`, width, height, caption);
const post = (name: string, caption: string) => shot(name, 1080, 1350, caption);

export interface GraphicsSlide {
  src: string;
  caption: string;
  /** The slide's own colour fills the screen while it is in front. */
  color: string;
  /** Text colour that reads on it. */
  ink: string;
}

const NAVY = "#062b55";
const WHITE = "#ffffff";

/** A solid button on a slide: filled with the slide's text colour, with text that always reads on it. */
export const solidOn = ({ color, ink }: GraphicsSlide) => ({
  background: ink,
  borderColor: ink,
  color: ink === WHITE ? color : WHITE,
});

const slide = (n: number, caption: string, color: string, ink = NAVY): GraphicsSlide => ({
  src: `/assets/graphics/story/6-slide-${n}.webp`,
  caption,
  color,
  ink,
});

/** The Graphics opening: the 8-slide "How Laundrae works" carousel, in order. */
export const graphicsSlides: GraphicsSlide[] = [
  slide(1, "From drop-off to claim", "#072b56", WHITE),
  slide(2, "Receive the order", "#00c5ad"),
  slide(3, "Start the washer", "#37a0e1"),
  slide(4, "Move it to the dryer", "#f68205"),
  slide(5, "Fold and pack", "#7739e9", WHITE),
  slide(6, "Put it on a shelf", "#fbfaef"),
  slide(7, "Release with the ticket", "#a0f7da"),
  slide(8, "Try it free", "#c3f6ff"),
];

/**
 * The Graphics chapters. Dates come from the design files and folders; a chapter without a known
 * date has none. File names start with the chapter's group (public/assets/graphics/story/).
 */
export const graphicsMilestones: Milestone[] = [
  {
    date: "Oct 2026",
    title: "Finding the logo",
    line: "A mascot came first, then washing machines, shelves and thread.",
    shots: [
      shot("1-water-board", 1440, 1178, "Five washing machine ideas"),
      shot("1-seal", 1080, 1080, "Mascot badge"),
      shot("1-wave", 1440, 1071, "Water inside the drum"),
      shot("1-drum", 1300, 890, "Softer base, two colours"),
      shot("1-pigeonhole", 1440, 416, "Shelf grid idea"),
      shot("1-thread", 1440, 469, "Thread idea"),
    ],
  },
  {
    date: "Oct 27–28, 2026",
    title: "First campaign",
    line: "Frames designed for the first promo video, plus its poster.",
    shots: [
      shot("2-pen-paper", 1440, 810, "Pen & paper"),
      shot("2-digital", 1440, 810, "Going digital"),
      shot("2-manual", 1440, 810, "When everything is manual"),
      shot("2-pricing", 1440, 810, "Automatic pricing"),
      shot("2-counter", 1440, 810, "The shop counter"),
      shot("2-notebook", 1440, 810, "The unpaid notebook"),
      post("2-intro", "First poster"),
    ],
  },
  {
    date: "Nov 4, 2026",
    title: "The claim ticket logo",
    line: "The logo became the thing every laundry customer holds.",
    shots: [
      shot("3-identity", 1440, 332, "Laundrae logo set"),
      shot("3-wordmark-navy", 866, 320, "Logo on navy"),
      shot("3-lockup-mint", 928, 320, "Logo on mint"),
      shot("3-icon", 640, 640, "App icon on navy"),
      shot("3-avatars", 1440, 667, "Profile picture options"),
    ],
  },
  {
    date: "Nov 13–19, 2026",
    title: "Launch posters and a flyer",
    line: "The first set looked like glass. A plain white set replaced it.",
    shots: [
      shot("4-cover-stub", 1440, 811, "Cover with the claim ticket"),
      post("4-glass-launch", "Launch poster, glass look"),
      post("4-clean-launch", "Launch poster, plain look"),
      post("4-glass-ticket", "Claim ticket poster, glass look"),
      post("4-whose", "Whose laundry is this?"),
      shot("4-flyer", 952, 1350, "A5 print flyer"),
    ],
  },
  {
    date: "Nov 25 – Dec 12, 2026",
    title: "Ads and posts",
    line: "One question or one tip per post.",
    shots: [
      post("5-photo", "No sales and order monitoring yet?"),
      post("5-navy", "Sales and order monitoring ad"),
      post("5-play", "Now on Google Play"),
      post("5-costs", "5 costs owners often forget"),
      post("5-phone-faq", "Can I use a cellphone?"),
      post("5-ticket", "Ticket number and QR"),
      post("5-owner", "One look for the owner"),
      post("5-free", "1 month free"),
      post("5-profit", "Monthly profit post"),
    ],
  },
  {
    date: "Nov 30, 2026",
    title: "An 8-slide carousel",
    line: "One order from drop-off to claim, one colour per step.",
    shots: graphicsSlides.map((s) => at(s.src, 1080, 1350, s.caption)),
  },
  {
    date: "",
    title: "Other channels",
    line: "Xplained, Disclipper and Shorts thumbnails.",
    shots: [
      at("/assets/graphics/xplained-fb-cover.webp", 1640, 624, "Xplained Facebook cover"),
      at("/assets/graphics/xplained-profile.webp", 720, 720, "Xplained mascot logo"),
      at("/assets/graphics/disclipper-banner.webp", 1600, 900, "Disclipper YouTube banner"),
      at("/assets/clips/clip-gps.webp", 720, 1280, "Shorts thumbnail, no GPS"),
      at("/assets/clips/clip-banana.webp", 720, 1280, "Shorts thumbnail, banana"),
      at("/assets/clips/clip-jet.webp", 720, 1280, "Shorts thumbnail, fighter jet"),
      at("/assets/clips/clip-robpay.webp", 720, 1280, "Shorts thumbnail, $3"),
    ],
  },
];
