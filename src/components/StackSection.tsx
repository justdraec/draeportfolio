import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";
import TechStackLogos, { TechStackKey } from "@/components/TechStackLogos";

const row1: TechStackKey[] = [
  "n8n", "make", "openai", "gemini", "claude", "vapi", "pinecone", "apify",
  "googlesheets", "voiceflow", "retell", "elevenlabs",
];

const logoNames: Record<TechStackKey, string> = {
  n8n: "n8n", make: "Make.com", openai: "OpenAI", claude: "Claude", gemini: "Gemini",
  voiceflow: "Voiceflow", vapi: "VAPI", retell: "Retell", elevenlabs: "ElevenLabs",
  pinecone: "Pinecone", airtable: "Airtable", googlesheets: "Sheets",
  googledocs: "Docs", outlook: "Outlook", apify: "Apify",
};

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const StackSection = () => (
  <section id="stack" className="py-24 relative overflow-hidden">
    <div className="container mx-auto px-6 relative z-10">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={stagger}
        className="text-center mb-16"
      >
        <motion.div variants={fadeUp} className="flex justify-center">
          <SectionLabel label="Stack" centered />
        </motion.div>
        <motion.h2 variants={fadeUp} className="font-heading font-bold uppercase text-3xl md:text-5xl leading-[1.05] tracking-[-1px]">
          Tools I<br /><span className="text-primary">Use</span>
        </motion.h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="marquee-container">
          <div className="marquee-track marquee-left">
            {[...row1, ...row1].map((tech, i) => (
              <div
                key={`r1-${i}`}
                className="flex-shrink-0 flex items-center gap-3 px-7 py-4 bg-card border border-[hsl(var(--foreground)/0.04)] rounded-xl hover:border-primary hover:bg-[hsl(var(--primary)/0.04)] transition-all duration-300"
              >
                <TechStackLogos techs={[tech]} size="sm" tileMode />
                <span className="text-sm font-medium text-foreground whitespace-nowrap">{logoNames[tech]}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default StackSection;
