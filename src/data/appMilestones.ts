export interface MilestoneShot {
  src: string;
  caption: string;
  width: number;
  height: number;
}

export interface Milestone {
  date: string;
  title: string;
  /** One plain line on what changed at this step. */
  line: string;
  /** The first shot is shown large, the rest in a row below it. */
  shots: MilestoneShot[];
}

const shot = (name: string, width: number, height: number, caption: string): MilestoneShot => ({
  src: `/assets/apps/history/${name}.webp`,
  width,
  height,
  caption,
});

/**
 * How Laundrae was designed, oldest first. Dates come from the app's own project history.
 * File names start with the milestone number (public/assets/apps/history/).
 */
export const appMilestones: Milestone[] = [
  {
    date: "Oct 13–16, 2026",
    title: "First version",
    line: "It began as Laundry OS, a web dashboard with a friendly mascot.",
    shots: [
      shot("1-overview", 1409, 1029, "First dashboard"),
      shot("1-website", 1249, 889, "First website"),
      shot("1-mascots", 1440, 1144, "Mascot set"),
      shot("1-logo-tries", 1440, 1178, "Washing machine logo ideas"),
      shot("1-orders", 1409, 1029, "Orders list"),
      shot("1-intake", 1424, 1040, "New order form"),
      shot("1-reports", 1424, 1200, "Sales reports"),
      shot("1-tracking", 900, 1050, "Customer order tracking"),
    ],
  },
  {
    date: "Oct 20–22, 2026",
    title: "Moved to Android",
    line: "Shops work at a counter, so it became a tablet and phone app.",
    shots: [
      shot("2-tablet", 1264, 800, "First tablet dashboard"),
      shot("2-stages", 1280, 800, "Loads by stage"),
      shot("2-phone", 374, 844, "Phone dashboard"),
      shot("2-phone-orders", 374, 844, "Phone orders"),
      shot("2-phone-queue", 374, 844, "Machine queue"),
      shot("2-phone-payment", 374, 844, "Partial payments"),
      shot("2-website", 1424, 1000, "Early access website"),
    ],
  },
  {
    date: "Oct 27, 2026",
    title: "Built around the day",
    line: "A new logo, and every screen got one clear next step.",
    shots: [
      shot("3-today", 1424, 960, "Today: what needs attention first"),
      shot("3-logo-thread", 1440, 469, "New logo, the one we used"),
      shot("3-logo-pigeonhole", 1440, 416, "Logo idea we dropped"),
      shot("3-process", 1424, 960, "Machines and folding"),
      shot("3-intake", 1424, 960, "New order in three steps"),
      shot("3-pickup", 1424, 960, "Collect the balance"),
      shot("3-shelf", 1424, 960, "Pack to a shelf"),
    ],
  },
  {
    date: "Nov 3–6, 2026",
    title: "Became Laundrae",
    line: "A new name, with a logo shaped like a claim ticket.",
    shots: [
      shot("4-identity", 1440, 505, "Laundrae logo set"),
      shot("4-icon", 640, 640, "App icon"),
      shot("4-today", 1424, 960, "Today with the new name"),
      shot("4-phone-today", 412, 860, "Today on a phone"),
      shot("4-phone-process", 412, 480, "Machines on a phone"),
      shot("4-phone-intake", 412, 480, "New order on a phone"),
    ],
  },
  {
    date: "Nov 9–10, 2026",
    title: "Machines you can see",
    line: "3D machines came first. Flat drawings were easier to read, so they won.",
    shots: [
      shot("5-carousel", 1136, 720, "One machine at a time, with its basket"),
      shot("5-3d", 1440, 360, "3D machine models"),
      shot("5-wall-3d", 1152, 720, "Machine wall, 3D try"),
      shot("5-wall-2d", 1152, 720, "Machine wall, flat try"),
      shot("5-cards", 1136, 720, "Card view"),
      shot("5-wall", 1136, 720, "Finished machine wall"),
      shot("5-phone", 374, 844, "Machines on a phone"),
    ],
  },
  {
    date: "Nov 13, 2026",
    title: "A cleaner look",
    line: "A side menu, soft glass cards and one main button per screen.",
    shots: [
      shot("6-dashboard", 1440, 960, "Dashboard"),
      shot("6-machine", 1440, 960, "Dryer finished, send to folding"),
      shot("6-process", 1440, 960, "All machines"),
      shot("6-new-order", 1440, 960, "Weight and price"),
      shot("6-pack", 1440, 960, "Tap a shelf to pack"),
      shot("6-claim", 1440, 960, "Payment and claim"),
      shot("6-before-after", 796, 844, "Phone app, before and after"),
    ],
  },
  {
    date: "Nov 24, 2026 – now",
    title: "On Google Play",
    line: "The app shops can download today.",
    shots: [
      shot("7-process", 1440, 810, "Machines"),
      shot("7-feature", 1024, 500, "Google Play banner"),
      shot("7-dashboard", 1440, 960, "Dashboard"),
      shot("7-new-order", 1440, 812, "New order, paid by GCash"),
      shot("7-ticket", 1440, 858, "Claim ticket"),
      shot("7-shelves", 1440, 810, "Shelves"),
      shot("7-claim", 1440, 810, "Customer claim"),
      shot("7-business", 1440, 810, "Sales and staff"),
      shot("7-profit", 1440, 999, "Profit today"),
      shot("7-drawer", 962, 1300, "Cash drawer count"),
      shot("7-phone-intake", 731, 1300, "New order on a phone"),
      shot("7-phone-process", 731, 1300, "Machines on a phone"),
      shot("7-phone-business", 731, 1300, "Sales on a phone"),
    ],
  },
];
