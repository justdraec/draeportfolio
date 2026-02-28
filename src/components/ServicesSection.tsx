import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";
import { Target, Brain, Phone, RefreshCw } from "lucide-react";

const services = [
  { num: "01", icon: Target, title: "Lead Generation", desc: "Scrapers that find prospects from LinkedIn, job boards — running daily without you touching a thing.", explore: "#projects" },
  { num: "02", icon: Brain, title: "Lead Qualification", desc: "AI scores and routes your leads. The good ones get flagged. The rest get filtered. No manual sorting.", explore: "#projects" },
  { num: "03", icon: Phone, title: "Voice Agents", desc: "VAPI-powered voice bots that call leads, have real conversations, and book meetings on your calendar.", explore: "#projects" },
  { num: "04", icon: RefreshCw, title: "Workflow Automation", desc: "Data entry, scheduling, CRM updates, notifications — whatever you're doing manually, I can probably automate it.", explore: "#projects" },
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
  <section id="services" className="py-24 relative overflow-hidden bg-[hsl(0,0%,10%)]">
    <div className="container mx-auto px-6 relative z-10">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={stagger}
        className="mb-16"
      >
        <motion.div variants={fadeUp}>
          <div className="section-label">
            <span className="!text-primary">Services</span>
          </div>
        </motion.div>
        <motion.h2 variants={fadeUp} className="font-heading font-bold uppercase text-3xl md:text-5xl leading-[1.05] tracking-[-1px] text-white mb-3">
          What I<br /><span className="text-primary">Build</span>
        </motion.h2>
        <motion.p variants={fadeUp} className="text-[15px] text-white/40 max-w-lg">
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
            className="group relative bg-white/[0.04] border border-white/[0.06] rounded-2xl p-9 pt-7 hover:bg-white/[0.07] hover:border-primary/30 hover:-translate-y-1 hover:shadow-[0_12px_40px_hsl(var(--primary)/0.1)] transition-all duration-350"
          >
            {/* Faded number */}
            <div className="absolute top-5 right-6 font-display text-[48px] leading-none text-white/[0.05] select-none pointer-events-none">
              {svc.num}
            </div>
            <div className="w-12 h-12 rounded-xl bg-[hsl(var(--primary)/0.12)] flex items-center justify-center mb-5">
              <svc.icon className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-heading text-lg font-semibold uppercase text-white mb-3">{svc.title}</h3>
            <p className="text-[13px] text-white/50 leading-relaxed mb-5">{svc.desc}</p>
            <a
              href={svc.explore}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector(svc.explore)?.scrollIntoView({ behavior: "smooth" });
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
