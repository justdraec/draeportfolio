export interface LaundraeAppPillar {
  number: string;
  title: string;
  summary: string;
  highlights: string[];
  previewMetric: string;
}

export interface LaundraePricingTier {
  name: string;
  priceMonthly: string;
  dailyCost: string;
  scope: string;
}

export interface LaundraeScreenPreview {
  id: "new-order" | "process" | "pickup";
  step: string;
  label: string;
  headline: string;
  caption: string;
  screenshotUrl?: string;
  mockRows: { title: string; meta: string; status: string; statusBg: string; statusText: string }[];
}

export const laundraeAssetData = {
  eyebrow: "App Assets · Offline-First Android POS",
  name: "Laundrae",
  summary:
    "An offline-first Android POS and operations app live on Google Play—built for Philippine laundry shops to replace paper record books with counter order intake, machine timers, staff PINs, QR claim tickets, and cloud sync.",
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.laundrae.app",
  websiteUrl: "https://www.laundrae.com",
  dashboardScreenshotUrl: "/assets/apps/laundrae-dashboard-2026.webp",
  gallery: [
    {
      src: "/assets/apps/laundrae-dashboard-2026.webp",
      alt: "Laundrae tablet dashboard with loads in each stage and orders that need attention",
      caption: "Tablet dashboard · loads by stage",
    },
    {
      src: "/assets/apps/laundrae-phone-process.webp",
      alt: "Laundrae Process screen on an Android phone showing each dryer and its load",
      caption: "Phone layout · machine queue",
    },
    {
      src: "/assets/apps/laundrae-website.webp",
      alt: "laundrae.com homepage hero: the digital system for your laundry shop",
      caption: "laundrae.com · product & pricing site",
    },
  ],
  trialBadge: "1 month free · In-app billing via Google Play + RevenueCat",
  pricingTiers: [
    {
      name: "1 Branch",
      priceMonthly: "₱375/mo",
      dailyCost: "~₱13/day",
      scope: "1 tablet + owner phone · unlimited staff",
    },
    {
      name: "2 Branches",
      priceMonthly: "₱700/mo",
      dailyCost: "~₱23/day",
      scope: "Up to 5 devices · unlimited staff",
    },
    {
      name: "3–5 Branches",
      priceMonthly: "₱1,500/mo",
      dailyCost: "~₱50/day",
      scope: "Up to 20 devices · multi-branch control",
    },
  ] satisfies LaundraePricingTier[],
  screens: [
    {
      id: "new-order",
      step: "01",
      label: "New Order",
      headline: "Receive & weigh at the counter",
      caption: "Pick saved customer, confirm kilo weight, auto-compute rates, and issue a ticket.",
      screenshotUrl: "/assets/apps/laundrae-new-order.webp",
      mockRows: [
        {
          title: "Maria Santos · 6 kg WDF",
          meta: "Auto-rate ₱45/kg · Claim #1036",
          status: "₱270 · GCash",
          statusBg: "#d5f9eb",
          statusText: "#0a5c50",
        },
        {
          title: "Comforter Add-on · 1 pc",
          meta: "Staff PIN: J. Reyes",
          status: "Ticket Queued",
          statusBg: "#dceffb",
          statusText: "#0b4a75",
        },
      ],
    },
    {
      id: "process",
      step: "02",
      label: "Process",
      headline: "Live washer, dryer & folding queues",
      caption: "Each wash, dry, and fold cycle is stamped by staff PIN with active machine timers.",
      screenshotUrl: "/assets/apps/laundrae-process.webp",
      mockRows: [
        {
          title: "Dryer 1 · Order #1034",
          meta: "Assigned: M. Cruz",
          status: "30 min left",
          statusBg: "#ffead0",
          statusText: "#8a3f00",
        },
        {
          title: "Dryer 2 · Order #1033",
          meta: "Ready for Folding",
          status: "Cycle done",
          statusBg: "#d5f9eb",
          statusText: "#0a5c50",
        },
      ],
    },
    {
      id: "pickup",
      step: "03",
      label: "Pickup",
      headline: "Shelf lookup & balance release",
      caption: "Scan the printed QR claim ticket, check unpaid balance, and hand over.",
      screenshotUrl: "/assets/apps/laundrae-pickup.webp",
      mockRows: [
        {
          title: "#1002 Dennis Ocampo",
          meta: "Shelf B1 · Due 3 days ago",
          status: "Overdue",
          statusBg: "#fee2e2",
          statusText: "#991b1b",
        },
        {
          title: "#1008 Joy Castillo",
          meta: "Shelf A2 · Verified QR",
          status: "Paid · Release",
          statusBg: "#d5f9eb",
          statusText: "#0a5c50",
        },
      ],
    },
  ] satisfies LaundraeScreenPreview[],
  appFeatures: [
    {
      number: "01",
      title: "Offline-First Counter POS & 5-Stage Order Flow",
      summary:
        "Runs smoothly on Android 8+ even during brownouts or weak shop Wi-Fi, handling every counter stage from drop-off to pickup without internet delays.",
      highlights: [
        "Receive → Weight & Auto-Rate Price → Wash/Dry/Fold → Pack & Shelve → Collect & Release",
        "Saved customer profiles, custom service pricing, and overdue/unpaid flags",
        "Large counter-friendly touch buttons built for fast staff onboarding",
      ],
      previewMetric: "Android 8+ · Offline",
    },
    {
      number: "02",
      title: "Staff PINs & Action Accountability",
      summary:
        "Every staff member signs actions with their own PIN so owners know who weighed, washed, folded, or released every load.",
      highlights: [
        "Individual staff PIN codes with unlimited staff accounts per shop",
        "Owner/manager PIN approval gates for sensitive refunds and discounts",
        "Real-time shift switching directly at the counter tablet",
      ],
      previewMetric: "Unlimited Staff PINs",
    },
    {
      number: "03",
      title: "QR Claim Tickets, Cash Drawer & Expense Logs",
      summary:
        "Prints thermal QR claim tickets for fast pickup scanning while tracking Cash, GCash, drawer short/over variance, and monthly shop expenses.",
      highlights: [
        "Thermal receipt printer integration with scannable pickup QR codes",
        "Separate Cash vs. GCash payment history tied to every order",
        "Daily drawer counts + rent, utilities, supplies, and payroll logs",
      ],
      previewMetric: "QR + GCash + Drawer",
    },
    {
      number: "04",
      title: "Automatic Cloud Sync & Multi-Branch Billing",
      summary:
        "Counters sync automatically to the cloud whenever online so owners can monitor revenue and branch status from their own phone via Google Play + RevenueCat billing.",
      highlights: [
        "Automatic cloud backup & owner mobile monitoring dashboard",
        "1-Month free trial with in-app Google Play + RevenueCat subscriptions",
        "Scales from 1 branch (₱375/mo) to 2 branches (₱700/mo) and 3–5 branches (₱1,500/mo)",
      ],
      previewMetric: "₱375 – ₱1,500 / mo",
    },
  ] satisfies LaundraeAppPillar[],
};
