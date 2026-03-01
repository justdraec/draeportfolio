import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";
import draePhoto from "@/assets/drae-about.png";

const spring = { type: "spring" as const, stiffness: 70, damping: 20 };

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { ...spring } },
};
const scaleIn = {
  hidden: { opacity: 0, scale: 0.9, filter: "blur(6px)" },
  visible: { opacity: 1, scale: 1, filter: "blur(0px)", transition: { ...spring } },
};

const skills = [
  { name: "n8n", desc: "Workflow automation platform", pct: "92%" },
  { name: "Make.com", desc: "Integration & automation tool", pct: "85%" },
  { name: "OpenAI", desc: "AI language models", pct: "88%" },
  { name: "VAPI", desc: "Voice AI agent platform", pct: "80%" },
  { name: "Pinecone", desc: "Vector database for RAG", pct: "74%" },
  { name: "Apify", desc: "Web scraping platform", pct: "78%" },
];

const AboutSection = () => (
  <section id="about" className="py-24 relative overflow-hidden">
    <div className="container mx-auto px-6 relative z-10">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
      >
        <motion.div variants={fadeUp}>
          <SectionLabel label="About" />
        </motion.div>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-16 mt-8">
        {/* Left — Photo + Bio */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="flex flex-col"
        >
          <motion.div variants={scaleIn} className="mb-8">
            <div className="relative rounded-2xl overflow-hidden border border-border group">
              <motion.img
                src={draePhoto}
                alt="Drae Cabatit"
                className="w-full h-auto object-cover max-h-[400px] transition-transform duration-700 group-hover:scale-105"
              />
              {/* Social icons overlay */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3">
                <a href="https://www.linkedin.com/in/audrey-james-cabatit-252453240/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-background/80 backdrop-blur flex items-center justify-center text-foreground hover:text-primary hover:scale-110 transition-all duration-300">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href="mailto:draecabatit@gmail.com" className="w-10 h-10 rounded-full bg-background/80 backdrop-blur flex items-center justify-center text-foreground hover:text-primary hover:scale-110 transition-all duration-300">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="space-y-4 text-[16px] text-muted-foreground leading-[1.8]">
            <p>
              My passion lies in the intersection of automation and AI, creating intelligent workflows that transform how businesses operate and elevating operational efficiency.
            </p>
            <p>
              I studied Human Resource Management, worked in social media — then discovered I could build systems that do in seconds what used to take people hours. Now I spend my days wiring up n8n workflows, connecting AI APIs, and building automation that actually runs in production.
            </p>
          </motion.div>
        </motion.div>

        {/* Right — Skill cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
          className="grid grid-cols-2 gap-4"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={scaleIn}
              whileHover={{ scale: 1.04, y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-card border border-border rounded-xl p-6 flex flex-col justify-between min-h-[120px] cursor-default hover:border-primary/40 transition-colors duration-300"
            >
              <div>
                <h4 className="font-heading text-foreground font-semibold text-base uppercase">{skill.name}</h4>
                <p className="text-muted-foreground text-xs mt-1">{skill.desc}</p>
              </div>
              <p className="text-primary font-display text-4xl text-right mt-2">{skill.pct}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;
