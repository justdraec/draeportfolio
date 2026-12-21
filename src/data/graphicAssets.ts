export interface GraphicDesignAsset {
  id: string;
  title: string;
  category: string;
  aspect: "1:1" | "4:5" | "16:9";
  headlinePreview: string;
  summary: string;
  toolsUsed: string[];
  accentGradient: string;
  expectedFilename: string;
  imageUrl?: string;
}

export const graphicDesignAssets: GraphicDesignAsset[] = [
  {
    id: "laundrae-brand-identity",
    title: "Laundrae Notched Ticket Brand Identity",
    category: "Brand Identity · Logo & Design Tokens",
    aspect: "16:9",
    headlinePreview: "Deep Navy #062b55 + Fresh Mint #00c5ad Ticket System",
    summary:
      "Complete visual identity system inspired by physical laundry claim tickets—custom notched badge geometry, Nunito + italic Fraunces typography, and high-contrast counter UI tokens.",
    toolsUsed: ["Brand Systems", "Figma", "CSS Design Tokens"],
    accentGradient: "from-[#062b55] via-[#0b3a6e] to-[#00c5ad]",
    expectedFilename: "public/assets/graphics/laundrae-brand-identity.png",
    imageUrl: "/assets/graphics/laundrae-brand-identity.png",
  },
  {
    id: "laundrae-meta-static-ads",
    title: "Google Play Launch — Tablet & Phone Creative",
    category: "Paid Social · Direct-Response Static Ads",
    aspect: "4:5",
    headlinePreview: "Run Your Laundry Shop In One Place",
    summary:
      "Scroll-stopping static Facebook launch creative combining Process on tablet and Pickup on phone with clear Google Play Store positioning.",
    toolsUsed: ["Figma", "Canva Pro", "Direct-Response Layout"],
    accentGradient: "from-[#0b0a14] via-[#3b1d78] to-[#ec4899]",
    expectedFilename: "public/assets/graphics/laundrae-meta-static-ads.png",
    imageUrl: "/assets/graphics/laundrae-meta-static-ads.png",
  },
  {
    id: "laundrae-social-carousels",
    title: "How Laundrae Works — 8-Slide Taglish Carousel",
    category: "Social Media · Educational Swipes",
    aspect: "4:5",
    headlinePreview: "6 Counter Steps From Drop-Off to Claim",
    summary:
      "Modular 8-slide social carousel breaking down Receive, Wash, Dry, Fold & Pack, Shelf, and Release for Philippine laundry shop owners.",
    toolsUsed: ["Figma", "Editorial Typography", "Social Content"],
    accentGradient: "from-[#0a5c50] via-[#00957f] to-[#7eedc8]",
    expectedFilename: "public/assets/graphics/laundrae-social-carousels.png",
    imageUrl: "/assets/graphics/laundrae-social-carousels.png",
  },
  {
    id: "laundrae-claim-ticket-poster",
    title: "QR Claim Ticket Feature Graphic",
    category: "Product Education · Static Poster",
    aspect: "4:5",
    headlinePreview: "Ticket Number + QR — Mabilis Ang Claiming",
    summary:
      "Taglish visual breakdown showing 58mm/80mm thermal QR claim tickets, privacy-friendly first-name receipts, and paid-before-release safeguards.",
    toolsUsed: ["Figma", "Print & UI Mockup", "Direct-Response Copy"],
    accentGradient: "from-[#062b55] via-[#0a4b68] to-[#00957f]",
    expectedFilename: "public/assets/graphics/laundrae-claim-ticket-poster.png",
    imageUrl: "/assets/graphics/laundrae-claim-ticket-poster.png",
  },
  {
    id: "laundrae-profit-screen-post",
    title: "Owner Profit & Cash vs. GCash Breakdown Post",
    category: "Paid Social · Owner Dashboard",
    aspect: "4:5",
    headlinePreview: "Collected This Month + Net Profit Breakdown",
    summary:
      "Mobile owner-view graphic highlighting monthly revenue split across Cash, GCash, and unpaid balances minus shop bills, salaries, and LPG expenses.",
    toolsUsed: ["Figma", "Product Visuals", "Social Ads"],
    accentGradient: "from-[#062b55] via-[#0b3a6e] to-[#0a5c50]",
    expectedFilename: "public/assets/graphics/laundrae-profit-screen-post.png",
    imageUrl: "/assets/graphics/laundrae-profit-screen-post.png",
  },
  {
    id: "laundrae-print-flyer",
    title: "A5 Print Flyer & QR Download Sheet",
    category: "Print Collateral · Field Marketing",
    aspect: "4:5",
    headlinePreview: "Alam Mo Kung Kanino Ang Labada, At Nasaan Na",
    summary:
      "Clean A5 print-ready Taglish sales flyer with three core value pillars, scannable QR installer code, and offline-first Android 8+ requirements.",
    toolsUsed: ["Print Layout", "Typography", "QR Integration"],
    accentGradient: "from-[#18181b] via-[#062b55] to-[#00957f]",
    expectedFilename: "public/assets/graphics/laundrae-print-flyer.png",
    imageUrl: "/assets/graphics/laundrae-print-flyer.png",
  },
];
