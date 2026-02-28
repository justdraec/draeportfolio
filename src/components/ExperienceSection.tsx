import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";

const timeline = [
  {
    date: "NOW",
    emoji: "🚀",
    title: "AI Automation Builder",
    subtitle: "Freelance",
    desc: "Building and shipping automation workflows for real businesses. Lead gen, voice agents, RAG systems — if it can be automated, I'm probably building it.",
  },
  {
    date: "BEFORE THAT",
    emoji: "📱",
    title: "Social Media Manager",
    subtitle: "Apis Coin — BeTech Digital Solutions",
    desc: "Ran social campaigns and content. Realized I was spending half my time on tasks a bot could do. That's when the switch happened.",
  },
  {
    date: "FOUNDATION",
    emoji: "🎓",
    title: "BS Business Administration",
    subtitle: "HRM Major — Saint Columban College",
    desc: "Learned how organizations work, how processes flow, and how people operate. Turns out that's exactly what you need to know to build good automation.",
  },
];

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const ExperienceSection = () => (
  <section id="experience" className="py-24 relative overflow-hidden">
    <div className="container mx-auto px-6 relative z-10">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={stagger}
        className="mb-16"
      >
        <motion.div variants={fadeUp}><SectionLabel label="Path" /></motion.div>
        <motion.h2 variants={fadeUp} className="font-heading font-bold uppercase text-3xl md:text-5xl leading-[1.05] tracking-[-1px] mb-3">
          How I<br /><span className="text-primary">Got Here</span>
        </motion.h2>
        <motion.p variants={fadeUp} className="text-[15px] text-muted-foreground max-w-lg">
          Short version — I went from managing people to managing machines.
        </motion.p>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={stagger}
        className="relative max-w-2xl"
      >
        {/* Vertical line */}
        <div className="absolute left-[25px] top-0 bottom-0 w-[2px] bg-[hsl(var(--foreground)/0.06)]" />

        <div className="space-y-10">
          {timeline.map((entry) => (
            <motion.div key={entry.title} variants={fadeUp} className="relative flex gap-6">
              {/* Dot */}
              <div className="relative z-10 flex-shrink-0 w-[50px] h-[50px] rounded-full bg-card border-[3px] border-primary flex items-center justify-center text-xl shadow-sm">
                {entry.emoji}
              </div>

              {/* Content card */}
              <div className="card-hover bg-card rounded-2xl p-7 border border-[hsl(var(--foreground)/0.04)] shadow-[0_4px_20px_rgba(0,0,0,0.04)] flex-1">
                <div className="text-[12px] font-semibold uppercase tracking-[1.5px] text-primary mb-2">
                  {entry.date}
                </div>
                <h3 className="font-heading text-xl font-bold uppercase mb-1">{entry.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{entry.subtitle}</p>
                <p className="text-[14px] text-muted-foreground leading-relaxed">{entry.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default ExperienceSection;
