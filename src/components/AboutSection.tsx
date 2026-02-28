import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";
import { Zap, Bot, Link2, BarChart3 } from "lucide-react";

const cards = [
  { icon: Zap, title: "Workflow Design", desc: "Multi-step automations with logic, error handling, and real data." },
  { icon: Bot, title: "AI Integration", desc: "OpenAI, Gemini, Claude — plugged into workflows that actually do things." },
  { icon: Link2, title: "System Wiring", desc: "Connecting tools and APIs so everything talks to each other." },
  { icon: BarChart3, title: "RAG Systems", desc: "Vector search + AI for smarter document processing." },
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const AboutSection = () => (
  <section id="about" className="py-24 relative overflow-hidden">
    <div className="container mx-auto px-6 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        {/* Left — Text */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
        >
          <motion.div variants={fadeUp}>
            <SectionLabel label="About Me" />
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="font-heading font-bold uppercase text-3xl md:text-4xl leading-[1.1] tracking-[-0.5px] mb-6"
          >
            From HR grad<br />
            to building AI<br />
            <span className="text-primary">workflows.</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="space-y-4 text-[15px] text-muted-foreground leading-[1.7] max-w-[480px]">
            <p>
              I studied Human Resource Management, worked in social media — then discovered I could build systems that do in seconds what used to take people hours. That shift changed everything for me.
            </p>
            <p>
              Now I spend my days wiring up n8n workflows, connecting AI APIs, and building automation that actually runs in production. Not theory — working systems.
            </p>
          </motion.div>
        </motion.div>

        {/* Right — 2x2 Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="grid grid-cols-2 gap-4"
        >
          {cards.map((card) => (
            <motion.div
              key={card.title}
              variants={fadeUp}
              className="card-hover card-accent-border bg-card rounded-2xl p-7 border border-[hsl(var(--foreground)/0.04)] shadow-[0_4px_20px_rgba(0,0,0,0.04)]"
            >
              <div className="w-12 h-12 rounded-xl bg-[hsl(var(--primary)/0.08)] flex items-center justify-center mb-4">
                <card.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-heading text-[17px] font-semibold uppercase mb-2">{card.title}</h3>
              <p className="text-[13px] text-muted-foreground leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;
