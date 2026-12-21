import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Pause, Play } from "lucide-react";

import logoN8n from "@/assets/logos/n8n.png";
import logoMake from "@/assets/logos/make.png";
import logoClaude from "@/assets/logos/claude.svg";
import logoOpenai from "@/assets/logos/openai.svg";
import logoAirtable from "@/assets/logos/airtable.png";
import logoPinecone from "@/assets/logos/pinecone.svg";
import logoApify from "@/assets/logos/apify.png";
import logoGemini from "@/assets/logos/gemini.png";

import scnPortalDashboard from "@/assets/scn-portal-dashboard.png";
import scnSettlementLetter from "@/assets/scn-settlement-letter.png";
import scnWtBooking from "@/assets/scn-walkthrough-booking-confirmation.png";
import scnWtTrade from "@/assets/scn-walkthrough-trade-notification.png";
import scnDefPass from "@/assets/scn-defect-pass-action-webhook.png";
import workflowOpportunity from "@/assets/workflow-opportunity-surfacer.png";
import workflowInbox from "@/assets/workflow-inbox-manager.png";

const stackLogos = [
  { name: "n8n", src: logoN8n, w: 1920, h: 768 },
  { name: "Make.com", src: logoMake, w: 1024, h: 1024 },
  { name: "Claude", src: logoClaude, w: 1200, h: 1200 },
  { name: "OpenAI", src: logoOpenai, w: 800, h: 800 },
  { name: "Airtable", src: logoAirtable, w: 1920, h: 1080 },
  { name: "Pinecone", src: logoPinecone, w: 4000, h: 818 },
  { name: "Apify", src: logoApify, w: 1920, h: 507 },
  { name: "Gemini", src: logoGemini, w: 1080, h: 1080 },
];

type VisualTile =
  | { kind: "image"; id: string; title: string; subtitle: string; src: string; href: string }
  | {
      kind: "graphic";
      id: string;
      title: string;
      subtitle: string;
      gradient: string;
      badge: string;
      href: string;
    };

const topStripTiles: VisualTile[] = [
  {
    kind: "image",
    id: "tile-laundrae-pos",
    title: "LAUNDRAE POS",
    subtitle: "Offline-First Android App · Google Play",
    src: "/assets/apps/laundrae-dashboard.webp",
    href: "/projects/apps",
  },
  {
    kind: "image",
    id: "tile-portal",
    title: "BUYER & HOMEOWNER PORTAL",
    subtitle: "Make.com + Softr + Airtable",
    src: scnPortalDashboard,
    href: "/projects/automations",
  },
  {
    kind: "image",
    id: "tile-fb-ad",
    title: "9:16 META HOOK AD",
    subtitle: "Alam mo kung kanino, nasaan na, at bayad na?",
    src: "/assets/videos/laundrae-fb-hook-ad-poster.webp",
    href: "/projects/motion",
  },
  {
    kind: "image",
    id: "tile-rag",
    title: "OPPORTUNITY SURFACER RAG",
    subtitle: "n8n · 3–4 hrs/day → 0 hrs/day",
    src: workflowOpportunity,
    href: "/projects/automations",
  },
  {
    kind: "image",
    id: "tile-brand-design",
    title: "BRAND TICKET SYSTEM",
    subtitle: "Logo, Design Tokens & Store Graphics",
    src: "/assets/graphics/laundrae-brand-identity.png",
    href: "/projects/graphics",
  },
];

const bottomStripTiles: VisualTile[] = [
  {
    kind: "image",
    id: "tile-inbox",
    title: "SMART INBOX MANAGER",
    subtitle: "n8n + RAG · 25 hrs/week saved",
    src: workflowInbox,
    href: "/projects/automations",
  },
  {
    kind: "image",
    id: "tile-taglish",
    title: "16:9 APP WALKTHROUGH",
    subtitle: "Counter-to-Pickup Video Showcase",
    src: "/assets/videos/laundrae-walkthrough-16x9-poster.webp",
    href: "/projects/motion",
  },
  {
    kind: "image",
    id: "tile-settlement",
    title: "SETTLEMENT JOURNEY",
    subtitle: "Make.com Idempotent Pipeline",
    src: scnSettlementLetter,
    href: "/projects/automations",
  },
  {
    kind: "image",
    id: "tile-paid-static",
    title: "PAID SOCIAL AD GRAPHICS",
    subtitle: "Google Play Launch Creative",
    src: "/assets/graphics/laundrae-meta-static-ads.png",
    href: "/projects/graphics",
  },
  {
    kind: "image",
    id: "tile-wt",
    title: "WALKTHROUGH SCHEDULER",
    subtitle: "Make.com · 68 Trade Emails in ~140s",
    src: scnWtBooking,
    href: "/projects/automations",
  },
  {
    kind: "image",
    id: "tile-defect",
    title: "HANDOVER & DEFECTS",
    subtitle: "1-Tap Audited Webhooks",
    src: scnDefPass,
    href: "/projects/automations",
  },
  {
    kind: "image",
    id: "tile-trade",
    title: "6PM TRADE DISPATCH",
    subtitle: "Make.com + Resend Automation",
    src: scnWtTrade,
    href: "/projects/automations",
  },
];

/** `copy` marks the repeat that makes the loop seamless: seen, but skipped by keyboards and screen readers. */
const TileCard = ({ tile, copy = false }: { tile: VisualTile; copy?: boolean }) => {
  const navigate = useNavigate();

  return (
    <a
      href={tile.href}
      aria-hidden={copy || undefined}
      tabIndex={copy ? -1 : undefined}
      onClick={(e) => {
        e.preventDefault();
        navigate(tile.href);
      }}
      className="group relative shrink-0 w-[270px] sm:w-[340px] aspect-[16/10] rounded-[18px] overflow-hidden border border-black/20 bg-white block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
    >
      {tile.kind === "image" ? (
        <img
          src={tile.src}
          alt={copy ? "" : tile.title}
          width={340}
          height={213}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div
          className={`h-full w-full bg-gradient-to-br ${tile.gradient} p-5 flex flex-col justify-between`}
        >
          <span className="self-start rounded-full border border-white/40 bg-black/35 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-white">
            {tile.badge}
          </span>
          <div>
            <p className="font-display text-xl sm:text-2xl uppercase text-white leading-none">
              {tile.title}
            </p>
            <p className="mt-1.5 text-xs font-medium text-white/90">{tile.subtitle}</p>
          </div>
        </div>
      )}

      {tile.kind === "image" && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-3.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-white">
            {tile.title}
          </p>
          <p className="text-[11px] text-zinc-200">{tile.subtitle}</p>
        </div>
      )}
    </a>
  );
};

const ShowcaseStripSection = () => {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Tools and shipped work strip"
      className={`bg-white text-black py-6 md:py-10 overflow-hidden ${
        paused ? "marquee-paused" : ""
      }`}
    >
      {/* Row 1: Monochrome Black Tool Logos */}
      <div className="relative overflow-hidden py-4 border-y border-black/15">
        <div className="studio-marquee-track studio-marquee-left items-center gap-12 sm:gap-16">
          {[...stackLogos, ...stackLogos, ...stackLogos].map((logo, idx) => (
            <div
              key={`${logo.name}-${idx}`}
              aria-hidden={idx >= stackLogos.length || undefined}
              className="flex items-center gap-3 shrink-0 px-2"
            >
              <img
                src={logo.src}
                alt={idx >= stackLogos.length ? "" : logo.name}
                width={Math.round((logo.w / logo.h) * 28)}
                height={28}
                loading="lazy"
                className="h-6 sm:h-7 w-auto object-contain brightness-0 opacity-80"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Motion Pause/Play Control (WCAG 2.2.2) */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-10 md:px-14 pt-5 pb-3 flex items-center justify-between gap-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-600">
          APPS · AUTOMATIONS · PROMOTIONAL VIDEOS · GRAPHIC DESIGNS
        </p>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play showcase strip" : "Pause showcase strip"}
          className="inline-flex items-center gap-1.5 rounded-full border border-black/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-black hover:bg-black hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
        >
          {paused ? (
            <>
              <Play className="h-3 w-3" aria-hidden="true" />
              <span>Play</span>
            </>
          ) : (
            <>
              <Pause className="h-3 w-3" aria-hidden="true" />
              <span>Pause</span>
            </>
          )}
        </button>
      </div>

      {/* Row 2 & Row 3: Dual Opposite-Direction Vibrant Rounded Tiles */}
      <div className="space-y-4">
        <div className="overflow-hidden">
          <div className="studio-marquee-track studio-marquee-left gap-4 px-2">
            {[...topStripTiles, ...topStripTiles].map((tile, idx) => (
              <TileCard key={`${tile.id}-top-${idx}`} tile={tile} copy={idx >= topStripTiles.length} />
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="studio-marquee-track studio-marquee-right gap-4 px-2">
            {[...bottomStripTiles, ...bottomStripTiles].map((tile, idx) => (
              <TileCard key={`${tile.id}-bot-${idx}`} tile={tile} copy={idx >= bottomStripTiles.length} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShowcaseStripSection;
