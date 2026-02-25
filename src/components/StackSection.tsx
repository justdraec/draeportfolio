import { motion } from "framer-motion";
import TechStackLogos, { TechStackKey } from "@/components/TechStackLogos";

const row1: TechStackKey[] = ["n8n", "make", "openai", "claude", "gemini", "voiceflow", "vapi", "retell", "elevenlabs", "pinecone", "airtable", "googlesheets", "googledocs", "outlook", "apify"];
const row2: TechStackKey[] = ["apify", "outlook", "googledocs", "googlesheets", "airtable", "pinecone", "elevenlabs", "retell", "vapi", "voiceflow", "gemini", "claude", "openai", "make", "n8n"];

const StackSection = () => {
  return (
    <section id="stack" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[hsl(260,25%,7%)]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-[hsl(265,60%,25%,0.12)] blur-[120px]" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <p className="text-[hsl(270,40%,65%)] font-medium mb-3 text-sm tracking-wide uppercase">Tools & Integrations</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-[hsl(0,0%,88%)]">The Stack</h2>
          <p className="text-[hsl(0,0%,50%)] text-lg max-w-2xl mx-auto">
            Built around <span className="text-foreground font-medium">n8n</span> and <span className="text-foreground font-medium">Make.com</span> as core orchestrators—integrated with the AI, voice, and data tools your business already uses.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="space-y-6 mb-16"
        >
          <div className="marquee-container">
            <div className="marquee-track marquee-left">
              {[...row1, ...row1].map((tech, i) => (
                <LogoTile key={`r1-${i}`} tech={tech} />
              ))}
            </div>
          </div>
          <div className="marquee-container">
            <div className="marquee-track marquee-right">
              {[...row2, ...row2].map((tech, i) => (
                <LogoTile key={`r2-${i}`} tech={tech} />
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-3xl mx-auto text-center bg-[hsl(265,15%,12%,0.6)] rounded-2xl p-8 md:p-12 border border-[hsl(265,20%,25%,0.4)] backdrop-blur-sm"
        >
          <h3 className="text-2xl font-bold mb-4 text-[hsl(0,0%,88%)]">Why n8n & Make.com?</h3>
          <p className="text-[hsl(0,0%,50%)] leading-relaxed">
            Both platforms give SMBs enterprise-grade automation without enterprise complexity. n8n offers 
            self-hosted flexibility and deep technical control for agentic workflows. Make.com delivers 
            visual scenario building and rapid deployment for operations teams. I choose the right tool 
            for each use case—and often combine both—so you get reliable, scalable systems with no vendor 
            lock-in.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const logoNames: Record<TechStackKey, string> = {
  n8n: "n8n",
  make: "Make",
  openai: "OpenAI",
  claude: "Claude",
  gemini: "Gemini",
  voiceflow: "Voiceflow",
  vapi: "Vapi",
  retell: "Retell",
  elevenlabs: "ElevenLabs",
  pinecone: "Pinecone",
  airtable: "Airtable",
  googlesheets: "Sheets",
  googledocs: "Docs",
  outlook: "Outlook",
  apify: "Apify",
};

const LogoTile = ({ tech }: { tech: TechStackKey }) => {
  return (
    <div className="flex-shrink-0 w-24 flex flex-col items-center gap-2">
      <div className="gradient-border-card w-20 h-20 rounded-2xl bg-[hsl(0,0%,95%)] flex items-center justify-center shadow-md hover:scale-105 transition-transform duration-200">
        <TechStackLogos techs={[tech]} size="md" tileMode />
      </div>
      <span className="text-[hsl(0,0%,50%)] text-xs truncate w-full text-center">{logoNames[tech]}</span>
    </div>
  );
};

export default StackSection;
