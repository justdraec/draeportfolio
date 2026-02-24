import TechStackLogos, { TechStackKey } from "@/components/TechStackLogos";

// Two rows of logos for the marquee, duplicated for seamless looping
const row1: TechStackKey[] = ["n8n", "make", "openai", "claude", "gemini", "voiceflow", "vapi", "retell", "elevenlabs", "pinecone", "airtable", "googlesheets", "googledocs", "outlook", "apify"];
const row2: TechStackKey[] = ["apify", "outlook", "googledocs", "googlesheets", "airtable", "pinecone", "elevenlabs", "retell", "vapi", "voiceflow", "gemini", "claude", "openai", "make", "n8n"];

const StackSection = () => {
  return (
    <section id="stack" className="py-24 relative overflow-hidden">
      {/* Dark purple gradient background */}
      <div className="absolute inset-0 bg-[hsl(260,25%,7%)]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-[hsl(265,60%,25%,0.12)] blur-[120px]" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-[hsl(270,40%,65%)] font-medium mb-3 text-sm tracking-wide uppercase">Tools & Integrations</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-[hsl(0,0%,88%)]">The Stack</h2>
          <p className="text-[hsl(0,0%,50%)] text-lg max-w-2xl mx-auto">
            A carefully curated toolkit for building intelligent, scalable automation systems.
          </p>
        </div>

        {/* Marquee Carousel */}
        <div className="space-y-6 mb-16">
          {/* Row 1 - scrolls left */}
          <div className="marquee-container">
            <div className="marquee-track marquee-left">
              {[...row1, ...row1].map((tech, i) => (
                <LogoTile key={`r1-${i}`} tech={tech} />
              ))}
            </div>
          </div>
          {/* Row 2 - scrolls right */}
          <div className="marquee-container">
            <div className="marquee-track marquee-right">
              {[...row2, ...row2].map((tech, i) => (
                <LogoTile key={`r2-${i}`} tech={tech} />
              ))}
            </div>
          </div>
        </div>

        {/* Why This Stack */}
        <div className="max-w-3xl mx-auto text-center bg-[hsl(265,15%,12%,0.6)] rounded-2xl p-8 md:p-12 border border-[hsl(265,20%,25%,0.4)] backdrop-blur-sm">
          <h3 className="text-2xl font-bold mb-4 text-[hsl(0,0%,88%)]">Why This Stack?</h3>
          <p className="text-[hsl(0,0%,50%)] leading-relaxed">
            Every tool in my stack is chosen for a reason: reliability, scalability, and the ability to 
            integrate seamlessly with each other. I favor open platforms and APIs that give you full 
            ownership of your automation—no vendor lock-in, just powerful, flexible systems that grow 
            with your business.
          </p>
        </div>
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
