import make from "@/assets/logos/make.png";
import n8n from "@/assets/logos/n8n-icon.png";
import airtable from "@/assets/logos/airtable-icon.webp";
import googleSheets from "@/assets/logos/googlesheets.webp";
import googleDocs from "@/assets/logos/googledocs.png";
import claude from "@/assets/logos/claude.svg";
import openai from "@/assets/logos/openai.svg";
import pinecone from "@/assets/logos/pinecone-icon.png";
import vapi from "@/assets/logos/vapi.svg";
import apify from "@/assets/logos/apify.png";
import elevenlabs from "@/assets/logos/elevenlabs-icon.svg";
import gemini from "@/assets/logos/gemini-icon.png";
import react from "@/assets/logos/si/react.svg";
import typescript from "@/assets/logos/si/typescript.svg";
import supabase from "@/assets/logos/si/supabase.svg";
import android from "@/assets/logos/si/android.svg";
import nextjs from "@/assets/logos/si/nextdotjs.svg";
import googlePlay from "@/assets/logos/si/googleplay.svg";
import meta from "@/assets/logos/si/meta.svg";
import youtubeShorts from "@/assets/logos/si/youtubeshorts.svg";
import figma from "@/assets/logos/si/figma.svg";
import googleFonts from "@/assets/logos/si/googlefonts.svg";

/** A tool logo, or a lettered tile when no logo file is bundled (CapCut, Canva). */
export interface ServiceTool {
  name: string;
  src?: string;
  letter?: string;
  color?: string;
}

export interface StudioServiceItem {
  number: string;
  title: string;
  liveSub: string;
  /** Which project page the card opens (/projects/<key>). */
  project: "apps" | "automations" | "motion" | "graphics";
  tools: ServiceTool[];
}

export const studioServices: StudioServiceItem[] = [
  {
    number: "01",
    title: "Vibe-Coded Apps & MVPs",
    project: "apps",
    liveSub: "Live · Google Play App",
    tools: [
      { name: "React", src: react },
      { name: "TypeScript", src: typescript },
      { name: "Supabase", src: supabase },
      { name: "Android", src: android },
      { name: "Next.js", src: nextjs },
      { name: "Google Play", src: googlePlay },
    ],
  },
  {
    number: "02",
    title: "n8n & Make.com Automations",
    project: "automations",
    liveSub: "14+ Live Scenarios",
    tools: [
      { name: "Make.com", src: make },
      { name: "n8n", src: n8n },
      { name: "Airtable", src: airtable },
      { name: "Google Sheets", src: googleSheets },
      { name: "Google Docs", src: googleDocs },
    ],
  },
  {
    number: "03",
    title: "AI Agents & Claude Code Ops",
    project: "automations",
    liveSub: "25 hrs/wk Saved",
    tools: [
      { name: "Claude", src: claude },
      { name: "OpenAI", src: openai },
      { name: "Pinecone", src: pinecone },
      { name: "VAPI", src: vapi },
      { name: "Apify", src: apify },
    ],
  },
  {
    number: "04",
    title: "Promotional Videos & Motion",
    project: "motion",
    liveSub: "5 Shipped Cuts",
    tools: [
      { name: "CapCut", letter: "Cc", color: "#000000" },
      { name: "ElevenLabs", src: elevenlabs },
      { name: "Meta Ads", src: meta },
      { name: "YouTube Shorts", src: youtubeShorts },
    ],
  },
  {
    number: "05",
    title: "Graphic Design & Typography",
    project: "graphics",
    liveSub: "6 Brand Packs",
    tools: [
      { name: "Figma", src: figma },
      { name: "Canva", letter: "C", color: "#00C4CC" },
      { name: "Gemini", src: gemini },
      { name: "Google Fonts", src: googleFonts },
    ],
  },
];

export const aboutStory = {
  heading: "ABOUT ME",
  body: "I came from Human Resource Management and social media, not traditional engineering—so I obsess over real bottlenecks and audience hooks. Today I vibe-code full products like Laundrae (live on Google Play), wire production n8n & Make.com AI workflows, and produce the launch videos and graphics that convert users.",
  ctaLabel: "SEE MY WORK ↓",
};
