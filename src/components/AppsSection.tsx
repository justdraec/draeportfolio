import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import SectionLabel from "./SectionLabel";
import appAtelier from "@/assets/app-atelier-flow.png";
import appCanvas from "@/assets/app-canvas-flow.png";

const spring = { type: "spring" as const, stiffness: 70, damping: 20 };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { ...spring } },
};

interface App {
  id: string;
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  liveUrl: string;
  githubUrl?: string;
  screenshot?: string;
}

const apps: App[] = [
  {
    id: "atelier-flow",
    name: "Atelier Flow",
    tagline: "AI procurement ops for interior-design studios",
    description:
      "A keyboard-first procurement platform — spec drafting, PO approvals, and a vendor scorecard, run by four AI coordinators. Built end to end: a Next.js app on a Supabase backend, with an auth gate, admin, and analytics.",
    tech: ["Next.js", "React", "Supabase", "Tailwind"],
    liveUrl: "https://atelier-flow-umber.vercel.app",
    githubUrl: "https://github.com/justdraec/atelier-flow",
    screenshot: appAtelier,
  },
  {
    id: "canvas-flow",
    name: "Canvas Flow",
    tagline: "Turns manual work into an automation build plan",
    description:
      "An AI automation-opportunity tracker: a chat-based discovery flow, powered by Claude, interviews you, scores each opportunity, then generates a PRD and a build plan. A Vite + React front end on Supabase edge functions.",
    tech: ["Vite", "React", "Supabase", "Claude"],
    liveUrl: "https://automation-tracker-app.vercel.app",
    githubUrl: "https://github.com/justdraec/automation-tracker",
    screenshot: appCanvas,
  },
];

const AppCard = ({ app }: { app: App }) => (
  <motion.div
    variants={fadeUp}
    whileHover={{ y: -6 }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
    className="group flex flex-col rounded-2xl overflow-hidden bg-card border border-border hover:border-primary/40 transition-colors duration-300"
  >
    {/* Screenshot / placeholder */}
    <div className="relative aspect-[16/9] overflow-hidden border-b border-border">
      {app.screenshot ? (
        <img
          src={app.screenshot}
          alt={`${app.name} screenshot`}
          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
          loading="lazy"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-secondary">
          <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 46, letterSpacing: 1 }} className="text-primary">
            {app.name}
          </span>
        </div>
      )}
      <span className="absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-primary text-primary-foreground">
        Live
      </span>
    </div>

    {/* Body */}
    <div className="flex flex-col flex-1 p-6">
      <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 30, lineHeight: 1.05 }} className="text-foreground">
        {app.name}
      </h3>
      <p className="mt-1.5 text-sm font-semibold text-primary">{app.tagline}</p>
      <p className="mt-3 text-[14.5px] text-muted-foreground leading-relaxed flex-1">{app.description}</p>

      {/* Tech pills */}
      <div className="flex flex-wrap gap-2 mt-5">
        {app.tech.map((t) => (
          <span
            key={t}
            className="uppercase bg-muted text-primary border border-border"
            style={{ fontSize: 11, padding: "4px 12px", borderRadius: 999, letterSpacing: "0.04em" }}
          >
            {t}
          </span>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap gap-3 mt-6">
        <a
          href={app.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-semibold uppercase tracking-wider hover:brightness-90 hover:-translate-y-0.5 active:scale-95 transition-all"
        >
          Visit Live <ArrowUpRight className="w-4 h-4" />
        </a>
        {app.githubUrl && (
          <a
            href={app.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-border text-foreground px-5 py-2.5 rounded-full text-sm font-semibold uppercase tracking-wider hover:bg-foreground hover:text-background hover:border-foreground active:scale-95 transition-all"
          >
            <Github className="w-4 h-4" /> GitHub
          </a>
        )}
      </div>
    </div>
  </motion.div>
);

const AppsSection = () => {
  return (
    <section id="apps" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={stagger} className="mb-12">
          <motion.div variants={fadeUp}>
            <SectionLabel label="Apps" />
          </motion.div>
          <motion.p variants={fadeUp} className="mt-5 text-muted-foreground text-base max-w-2xl">
            Full products I've designed and shipped end to end — live on the web, from the front end to the database to the deploy.
          </motion.p>
        </motion.div>

        <motion.div className="grid md:grid-cols-2 gap-5" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }}>
          {apps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AppsSection;
