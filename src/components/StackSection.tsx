import { Bot, Brain, Database, Mic2, Workflow, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const categories = [
  {
    title: "Logic",
    icon: Workflow,
    tools: ["n8n", "Make.com", "Zapier"],
    description: "Orchestration and workflow automation",
  },
  {
    title: "Intelligence",
    icon: Brain,
    tools: ["GPT-4o", "Claude", "Gemini", "OpenAI API"],
    description: "AI reasoning and decision-making",
  },
  {
    title: "Interface",
    icon: Bot,
    tools: ["Voiceflow", "Langflow", "Botpress"],
    description: "Conversational AI and chatbots",
  },
  {
    title: "Voice",
    icon: Mic2,
    tools: ["Vapi.ai", "Retell AI", "ElevenLabs"],
    description: "Voice synthesis and agents",
  },
  {
    title: "Database",
    icon: Database,
    tools: ["Pinecone", "Supabase", "Airtable"],
    description: "Vector stores and data management",
  },
  {
    title: "Documentation",
    icon: FileText,
    tools: ["Notion", "Coda", "Google Docs API"],
    description: "Knowledge base and docs automation",
  },
];

const StackSection = () => {
  return (
    <section id="stack" className="py-24">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">The Stack</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A carefully curated toolkit for building intelligent, scalable automation systems.
          </p>
        </div>

        {/* Capability Matrix */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          {categories.map((category, index) => (
            <Card 
              key={category.title} 
              className="hover-lift border-2 border-transparent hover:border-primary/30 transition-all duration-300"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <category.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{category.title}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{category.description}</p>
                <div className="flex flex-wrap gap-2">
                  {category.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground font-medium"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Why This Stack */}
        <div className="max-w-3xl mx-auto text-center bg-secondary/50 rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl font-bold mb-4">Why This Stack?</h3>
          <p className="text-muted-foreground leading-relaxed">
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

export default StackSection;
