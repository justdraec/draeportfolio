import { motion } from "framer-motion";
import { Users, Inbox, BarChart3, Briefcase } from "lucide-react";
import DotPatternCanvas from "@/components/ui/dot-pattern-canvas";

const categories = [
  {
    icon: Users,
    title: "Leads & Sales",
    examples: [
      "n8n workflow that syncs form leads to CRM with AI-powered enrichment",
      "Make.com scenario that auto-qualifies inbound leads via AI voice call",
      "Automated LinkedIn opportunity scraper with AI scoring (n8n + Apify)",
    ],
  },
  {
    icon: Inbox,
    title: "Inbox & Communication",
    examples: [
      "n8n RAG agent that classifies, prioritizes, and drafts email replies",
      "Make.com scenario that routes support tickets to the right team with AI summaries",
      "Auto-responder that handles FAQs and escalates complex queries (n8n + OpenAI)",
    ],
  },
  {
    icon: BarChart3,
    title: "Reporting & Research",
    examples: [
      "Make.com scenario that compiles weekly KPI reports from multiple data sources",
      "n8n pipeline that scrapes competitor websites and generates AI analysis briefs",
      "Automated market research engine with enriched Google Sheets output",
    ],
  },
  {
    icon: Briefcase,
    title: "Back-Office Admin",
    examples: [
      "n8n workflow that syncs invoices, receipts, and payment status across tools",
      "Make.com scenario that turns email inquiries into structured tasks with AI summaries",
      "Automated onboarding flow that provisions accounts and sends welcome sequences",
    ],
  },
];

const AutomationMapSection = () => {
  return (
    <section id="automate" className="py-24 relative overflow-hidden">
      {/* Layer 1: Dark base */}
      <div className="absolute inset-0 bg-[hsl(260,25%,7%)]" />

      {/* Layer 2: Interactive dot-pattern canvas */}
      <div className="absolute inset-0">
        <DotPatternCanvas
          gap={28}
          baseRadius={1.1}
          baseColor={[90, 80, 120]}
          baseOpacity={0.25}
          spotlightColor={[0, 220, 255]}
          spotlightRadius={200}
          spotlightGrow={1.8}
          wave
        />
      </div>

      {/* Layer 3: Vignette overlay — dark edges, transparent center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 0%, hsl(260 25% 7% / 0.4) 60%, hsl(260 25% 7% / 0.92) 100%)",
        }}
      />

      {/* Layer 4: Soft ambient glow */}
      <div className="absolute bottom-1/4 right-1/3 w-[500px] h-[500px] rounded-full bg-[hsl(270,60%,20%,0.08)] blur-[120px] pointer-events-none" />

      {/* Layer 5: Content */}
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <p className="text-[hsl(270,40%,65%)] font-medium mb-3 text-sm tracking-wide uppercase">Use Cases</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-[hsl(0,0%,88%)]">What I Automate</h2>
          <p className="text-[hsl(0,0%,50%)] text-lg max-w-2xl mx-auto">
            Common automation categories for SMBs—each built on n8n or Make.com and integrated with your existing tools.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto"
        >
          {categories.map((cat, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
              }}
              className="group relative gradient-border-card green-glow-hover p-8 rounded-2xl bg-[hsl(270,15%,12%,0.6)] border border-[hsl(270,20%,25%,0.5)] hover:border-transparent hover:bg-[hsl(270,15%,14%,0.8)] backdrop-blur-sm cursor-default transform-gpu transition-all duration-200 ease-out hover:-translate-y-1.5 hover:scale-[1.03] hover:shadow-[0_18px_45px_hsl(0,0%,0%,0.65)] focus-visible:-translate-y-1.5 focus-visible:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(150,70%,45%)]"
            >
              {/* Hover glow overlay */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-[hsl(270,40%,50%,0.04)]" />

              <div className="relative flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center text-[hsl(270,40%,70%)] group-hover:text-[hsl(270,50%,80%)] group-hover:bg-[hsl(270,30%,22%)] transition-colors duration-300">
                  <cat.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-[hsl(0,0%,90%)] group-hover:text-[hsl(0,0%,98%)] transition-colors duration-300">
                  {cat.title}
                </h3>
              </div>
              <ul className="relative space-y-3">
                {cat.examples.map((example, i) => (
                  <li
                    key={i}
                    className="text-sm text-[hsl(0,0%,50%)] group-hover:text-[hsl(0,0%,60%)] flex items-start gap-2 transition-colors duration-300"
                  >
                    <span className="text-[hsl(270,40%,55%)] group-hover:text-[hsl(270,50%,65%)] mt-1 shrink-0 transition-colors duration-300">
                      →
                    </span>
                    {example}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AutomationMapSection;
