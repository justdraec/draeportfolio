import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";
import { Target, Brain, Phone, RefreshCw } from "lucide-react";

const services = [
  { num: "01", icon: Target, title: "Lead Generation", desc: "Scrapers that find prospects from LinkedIn, job boards — running daily without you touching a thing." },
  { num: "02", icon: Brain, title: "Lead Qualification", desc: "AI scores and routes your leads. The good ones get flagged. The rest get filtered. No manual sorting." },
  { num: "03", icon: Phone, title: "Voice Agents", desc: "VAPI-powered voice bots that call leads, have real conversations, and book meetings on your calendar." },
  { num: "04", icon: RefreshCw, title: "Workflow Automation", desc: "Data entry, scheduling, CRM updates, notifications — whatever you're doing manually, I can probably automate it." },
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const ServicesSection = () => (
  <section id="services" className="py-24 relative overflow-hidden">
    <div className="container mx-auto px-6 relative z-10">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={stagger}
        className="mb-16"
      >
        <motion.div variants={fadeUp}>
          <SectionLabel label="Services" />
        </motion.div>
        <motion.p variants={fadeUp} className="text-[15px] text-muted-foreground max-w-lg mt-4">
          Automation that runs while you focus on what matters.
        </motion.p>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={stagger}
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
      >
        {services.map((svc) => (
          <motion.div
            key={svc.num}
            variants={fadeUp}
            className="group relative bg-card border border-border rounded-2xl p-8 pt-7 hover:border-primary/50 hover:-translate-y-1 hover:shadow-[0_12px_40px_hsl(var(--primary)/0.08)] transition-all duration-350"
          >
            <div className="absolute top-5 right-6 font-display text-[48px] leading-none text-foreground/[0.05] select-none pointer-events-none">
              {svc.num}
            </div>
            <div className="w-12 h-12 rounded-xl bg-[hsl(var(--primary)/0.12)] flex items-center justify-center mb-5">
              <svc.icon className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-heading text-lg font-semibold uppercase text-foreground mb-3">{svc.title}</h3>
            <p className="text-[13px] text-muted-foreground leading-relaxed mb-5">{svc.desc}</p>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-1.5 text-primary text-[13px] font-medium group-hover:gap-3 transition-all duration-300"
            >
              Explore <span>→</span>
            </a>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default ServicesSection;
