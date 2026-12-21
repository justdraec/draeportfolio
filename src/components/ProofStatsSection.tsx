import { Link } from "react-router-dom";

/**
 * The strongest results, as still text. They used to live only on the moving
 * showcase belt, where they were hard to read.
 */
const proofStats = [
  {
    value: "25 hrs",
    label: "saved every week",
    source: "Smart Inbox Manager · n8n + RAG",
    href: "/projects/automations",
  },
  {
    value: "68 emails",
    label: "sent in ~140 seconds",
    source: "Trade dispatch · Make.com",
    href: "/projects/automations",
  },
  {
    value: "3–4 hrs → 0",
    label: "of daily lead research",
    source: "Opportunity Surfacer · RAG agent",
    href: "/projects/automations",
  },
  {
    value: "Live",
    label: "on Google Play",
    source: "Laundrae POS · Android app",
    href: "/projects/apps",
  },
];

const ProofStatsSection = () => (
  <section aria-label="Results" className="bg-white px-5 sm:px-10 md:px-14 pb-10 md:pb-14">
    <ul className="max-w-[1400px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-[22px] border border-black/10 bg-black/10">
      {proofStats.map((stat) => (
        <li key={stat.value} className="bg-white">
          <Link
            to={stat.href}
            className="group flex h-full flex-col gap-1 px-5 py-5 md:px-7 md:py-6 transition-colors hover:bg-[#f2fdf9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#00c5ad]"
          >
            <span className="font-display uppercase whitespace-nowrap text-[22px] sm:text-[30px] lg:text-[clamp(26px,2.5vw,38px)] leading-none tracking-[-0.02em] text-black">
              {stat.value}
            </span>
            <span className="text-sm font-semibold text-black/80">{stat.label}</span>
            <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.08em] text-black/50 group-hover:text-[#0a5c50]">
              {stat.source} →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </section>
);

export default ProofStatsSection;
