import { motion } from "framer-motion";
import { Users, Inbox, BarChart3, Briefcase } from "lucide-react";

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
      <div className="absolute inset-0 bg-[hsl(260,25%,7%)]" />
      <div className="absolute bottom-1/4 right-1/3 w-[500px] h-[500px] rounded-full bg-[hsl(270,60%,20%,0.08)] blur-[120px]" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <p className="text-[hsl(270,40%,65%)] font-medium mb-3 text-sm tracking-wide uppercase">
            Use Cases
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-[hsl(0,0%,88%)]">
            What I Automate
          </h2>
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
              className="gradient-border-card green-glow-hover p-8 rounded-2xl bg-[hsl(270,15%,12%,0.6)] border border-[hsl(270,20%,25%,0.5)] hover:border-transparent transition-all duration-300 backdrop-blur-sm"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center text-[hsl(270,40%,70%)]">
                  <cat.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-[hsl(0,0%,90%)]">{cat.title}</h3>
              </div>
              <ul className="space-y-3">
                {cat.examples.map((example, i) => (
                  <li key={i} className="text-sm text-[hsl(0,0%,50%)] flex items-start gap-2">
                    <span className="text-[hsl(270,40%,55%)] mt-1 shrink-0">→</span>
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
