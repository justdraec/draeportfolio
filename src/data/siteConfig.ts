export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const siteConfig = {
  brandName: "Drae Cabatit",
  domain: "drae.pro",
  roleLabel: "Vibe Coder · AI Automations",
  email: "draecabatit@gmail.com",
  location: "Pagadian City, Zamboanga del Sur, Philippines",
  bookingUrl: "",
  /** Formspree form URL (https://formspree.io/f/xxxx). Empty = the form opens an email draft instead. */
  contactFormEndpoint: "",
  links: {
    linkedin: "https://www.linkedin.com/in/audrey-james-cabatit-252453240/",
    github: "https://github.com/justdraec",
    laundraeWeb: "https://www.laundrae.com",
    laundraePlay: "https://play.google.com/store/apps/details?id=com.laundrae.app",
  },
  navItems: [
    { id: "about", label: "ABOUT", href: "#about" },
    { id: "services", label: "SERVICES", href: "#services" },
    { id: "projects", label: "PROJECTS", href: "#projects" },
    { id: "contact", label: "CONTACT", href: "#contact" },
  ] satisfies NavItem[],
  hero: {
    headline: "HI, I'M DRAE",
    leftStatementLines: [
      "A VIBE CODER & AI VIDEO",
      "CREATOR SHIPPING REAL APPS,",
      "AUTOMATIONS & VIRAL VIDEOS ⚡",
    ],
    /** Plain-words promise for clients who don't know the jargon. */
    valueLine: "I build apps and automations that save your team hours every week.",
    ctaLabel: "CONTACT ME",
  },
} as const;
