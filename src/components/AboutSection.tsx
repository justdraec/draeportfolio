import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";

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
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={stagger}
        className="max-w-[680px]"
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
    </div>
  </section>
);

export default AboutSection;
