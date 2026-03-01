import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";
import draePhoto from "@/assets/drae-about-3.png";

const spring = { type: "spring" as const, stiffness: 70, damping: 20 };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { ...spring } },
};

const SocialBar = () => (
  <div className="flex items-center justify-between gap-4 bg-primary px-5 py-3.5 rounded-b" style={{ borderRadius: "0 0 4px 4px" }}>
    {/* Instagram */}
    <a href="#" target="_blank" rel="noopener noreferrer" className="text-primary-foreground hover:opacity-60 transition-opacity">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="2" width="20" height="20" rx="5"/>
        <circle cx="12" cy="12" r="5"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
      </svg>
    </a>
    {/* LinkedIn */}
    <a href="https://www.linkedin.com/in/audrey-james-cabatit-252453240/" target="_blank" rel="noopener noreferrer" className="text-primary-foreground hover:opacity-60 transition-opacity">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="2" width="20" height="20" rx="3"/>
        <line x1="8" y1="11" x2="8" y2="16"/>
        <line x1="8" y1="8" x2="8" y2="8.5" strokeLinecap="round" strokeWidth="2.5"/>
        <path d="M12 16v-5m0 0c0-1.5 1-2 2.5-2S17 10 17 11.5V16"/>
      </svg>
    </a>
    {/* GitHub */}
    <a href="#" target="_blank" rel="noopener noreferrer" className="text-primary-foreground hover:opacity-60 transition-opacity">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77A5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
      </svg>
    </a>
    {/* Upwork */}
    <a href="#" target="_blank" rel="noopener noreferrer" className="text-primary-foreground hover:opacity-60 transition-opacity">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M18.5 7c-1.8 3.2-3 5.3-5.5 7.2C10.5 12.3 9.3 10.1 8 7H5.5v8.5c0 1.4 1.1 2.5 2.5 2.5s2.5-1.1 2.5-2.5V13c.8 1 2 1.7 3 1.7 2.8 0 5-2.4 5-5.3V7h-2z"/>
      </svg>
    </a>
  </div>
);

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

      <div className="grid lg:grid-cols-2 gap-16 mt-8 items-center">
        {/* LEFT — Photo Frame */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="flex flex-col items-center lg:items-start"
        >
          <motion.div variants={fadeUp}>
            {/* Logo/signature above frame */}
            <div className="mb-[-16px] ml-2 z-10 relative">
              <span className="font-display text-[28px] tracking-[3px] leading-none">
                <span className="text-foreground">DR</span>
                <span className="text-primary">A</span>
                <span className="text-foreground">E</span>
              </span>
            </div>

            {/* Photo frame */}
            <div className="w-[340px] max-w-full" style={{ border: "2px solid hsl(var(--primary))", borderRadius: "4px 4px 0 0" }}>
              <img
                src={draePhoto}
                alt="Drae Cabatit"
                className="w-full h-auto object-cover"
                style={{ display: "block" }}
              />
            </div>

            {/* Social bar */}
            <div className="w-[340px] max-w-full">
              <SocialBar />
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT — About Text */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="flex flex-col justify-center"
        >
          <motion.p variants={fadeUp} className="text-[18px] text-muted-foreground leading-[1.8]">
            My passion lies in the intersection of automation and AI, creating intelligent workflows that transform how businesses operate and elevating operational efficiency.
          </motion.p>
          <motion.p variants={fadeUp} className="text-[15px] text-foreground/80 leading-[1.8] mt-7">
            I studied Human Resource Management, worked in social media — then discovered I could build systems that do in seconds what used to take people hours. Now I spend my days wiring up n8n workflows, connecting AI APIs, and building automation that actually runs in production.
          </motion.p>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;
