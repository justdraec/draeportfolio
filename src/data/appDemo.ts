/** Screens for the Apps opening: the app's versions flip past, then the finished app is used. */
export interface DemoVersion {
  label: string;
  src: string;
}

export interface DemoTab {
  name: string;
  src: string;
  /** Where the tap dot presses to open this tab, in % of the screen before it. */
  tap: [number, number];
  /** Opens as a pop-up instead of sliding in. */
  popup?: boolean;
}

export interface AppDemo {
  /** Oldest first; the last one is today's app and must match the first tab. */
  versions: DemoVersion[];
  tabs: DemoTab[];
}

const past = (name: string) => `/assets/apps/history/${name}.webp`;
const DASHBOARD = "/assets/apps/laundrae-dashboard-2026.webp";

export const tabletDemo: AppDemo = {
  versions: [
    { label: "Oct 13", src: past("1-overview") },
    { label: "Oct 22", src: past("2-tablet") },
    { label: "Oct 27", src: past("3-process") },
    { label: "Nov 4", src: past("4-today") },
    { label: "Nov 10", src: past("5-cards") },
    { label: "Nov 13", src: past("6-dashboard") },
    { label: "Today", src: DASHBOARD },
  ],
  tabs: [
    { name: "Dashboard", src: DASHBOARD, tap: [89.5, 7] },
    { name: "Business", src: past("7-business"), tap: [8.6, 35.2] },
    { name: "Process", src: past("7-process"), tap: [8.6, 39.8] },
    { name: "Pickup", src: past("7-shelves"), tap: [8.6, 46.6] },
    { name: "Claim", src: past("7-claim"), tap: [33, 8.2] },
    { name: "New Order", src: past("7-intake"), tap: [9.4, 14.7], popup: true },
  ],
};

export const phoneDemo: AppDemo = {
  versions: [
    { label: "Oct 22", src: past("2-phone") },
    { label: "Nov 4", src: past("4-phone-today") },
    { label: "Nov 10", src: past("5-phone") },
    { label: "Today", src: past("7-phone-business") },
  ],
  tabs: [
    { name: "Business", src: past("7-phone-business"), tap: [88.5, 6.3] },
    { name: "Process", src: past("7-phone-process"), tap: [30.5, 94] },
    { name: "Pickup", src: past("7-phone-shelves"), tap: [69.5, 94] },
    { name: "Claim", src: past("7-phone-claim"), tap: [88.5, 16.3] },
    { name: "New Order", src: past("7-phone-intake"), tap: [50, 75] },
    { name: "Ticket", src: past("7-phone-ticket"), tap: [50, 94] },
  ],
};
