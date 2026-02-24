import airtableLogo from "@/assets/logos/airtable.png";
import pineconeLogo from "@/assets/logos/pinecone.svg";
import geminiLogo from "@/assets/logos/gemini.png";
import openaiLogo from "@/assets/logos/openai.svg";
import claudeLogo from "@/assets/logos/claude.svg";
import elevenlabsLogo from "@/assets/logos/elevenlabs.svg";
import retellLogo from "@/assets/logos/retell.png";
import vapiLogo from "@/assets/logos/vapi.svg";
import n8nLogo from "@/assets/logos/n8n.png";
import makeLogo from "@/assets/logos/make.png";
import outlookLogo from "@/assets/logos/outlook.png";
import googlesheetsLogo from "@/assets/logos/googlesheets.webp";
import googledocsLogo from "@/assets/logos/googledocs.png";
import langflowLogo from "@/assets/logos/langflow.svg";
import voiceflowLogo from "@/assets/logos/voiceflow.webp";
import apifyLogo from "@/assets/logos/apify.png";

export type TechStackKey = 
  | "airtable"
  | "pinecone"
  | "gemini"
  | "openai"
  | "claude"
  | "elevenlabs"
  | "retell"
  | "vapi"
  | "n8n"
  | "make"
  | "outlook"
  | "googlesheets"
  | "googledocs"
  | "langflow"
  | "voiceflow"
  | "apify";

const techLogos: Record<TechStackKey, { src: string; alt: string }> = {
  airtable: { src: airtableLogo, alt: "Airtable" },
  pinecone: { src: pineconeLogo, alt: "Pinecone" },
  gemini: { src: geminiLogo, alt: "Gemini" },
  openai: { src: openaiLogo, alt: "OpenAI" },
  claude: { src: claudeLogo, alt: "Claude" },
  elevenlabs: { src: elevenlabsLogo, alt: "ElevenLabs" },
  retell: { src: retellLogo, alt: "Retell AI" },
  vapi: { src: vapiLogo, alt: "Vapi" },
  n8n: { src: n8nLogo, alt: "n8n" },
  make: { src: makeLogo, alt: "Make.com" },
  outlook: { src: outlookLogo, alt: "Outlook" },
  googlesheets: { src: googlesheetsLogo, alt: "Google Sheets" },
  googledocs: { src: googledocsLogo, alt: "Google Docs" },
  langflow: { src: langflowLogo, alt: "Langflow" },
  voiceflow: { src: voiceflowLogo, alt: "Voiceflow" },
  apify: { src: apifyLogo, alt: "Apify" },
};

interface TechStackLogosProps {
  techs: TechStackKey[];
  size?: "sm" | "md";
  tileMode?: boolean;
}

const TechStackLogos = ({ techs, size = "sm", tileMode = false }: TechStackLogosProps) => {
  if (tileMode) {
    // Single logo for tile mode (used in marquee)
    const tech = techs[0];
    const logo = techLogos[tech];
    return (
      <img
        src={logo.src}
        alt={logo.alt}
        title={logo.alt}
        className="h-8 w-8 object-contain"
      />
    );
  }

  const sizeClasses = size === "sm" ? "h-5 w-auto max-w-[60px]" : "h-6 w-auto max-w-[80px]";
  
  return (
    <div className="flex items-center gap-3 flex-wrap">
      {techs.map((tech) => {
        const logo = techLogos[tech];
        return (
          <img
            key={tech}
            src={logo.src}
            alt={logo.alt}
            title={logo.alt}
            className={`${sizeClasses} object-contain opacity-70 hover:opacity-100 transition-opacity`}
          />
        );
      })}
    </div>
  );
};

export default TechStackLogos;
