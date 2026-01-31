import { useState } from "react";
import { ArrowRight, Mail, MessageSquare, Mic } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type FilterType = "all" | "n8n" | "make" | "voiceflow";
type OutcomeType = "all" | "efficiency" | "growth" | "ui-ux";

interface Project {
  id: string;
  tag: string;
  title: string;
  impact: string;
  tools: FilterType[];
  outcomes: OutcomeType[];
  icon: React.ElementType;
  challenge: string;
  solution: string;
  result: string;
}

const projects: Project[] = [
  {
    id: "smart-inbox",
    tag: "Agentic AI",
    title: "Smart Inbox Manager",
    impact: "Reduced email processing time by 80%",
    tools: ["n8n"],
    outcomes: ["efficiency"],
    icon: Mail,
    challenge: "A growing startup was drowning in customer emails, missing critical inquiries and spending 4+ hours daily on manual triage.",
    solution: "Built an n8n workflow integrated with OpenAI's RAG system to automatically categorize, prioritize, and draft responses for incoming emails.",
    result: "80% reduction in email processing time, 0 missed urgent inquiries, and team capacity freed for strategic work.",
  },
  {
    id: "voice-agent",
    tag: "Lead Gen",
    title: "AI Voice Lead Qualification",
    impact: "Generated 50+ qualified leads per month",
    tools: ["make"],
    outcomes: ["growth"],
    icon: Mic,
    challenge: "Sales team was spending 60% of time on initial prospect calls that rarely converted.",
    solution: "Created a Make.com + Vapi.ai voice agent that handles initial qualification calls, gathering key information and scheduling meetings with qualified prospects.",
    result: "50+ qualified leads/month, 60% reduction in sales team's time on cold calls, 3x increase in meeting-to-close ratio.",
  },
  {
    id: "chatbot-flow",
    tag: "Customer Support",
    title: "Intelligent Support Chatbot",
    impact: "Resolved 70% of tickets without human intervention",
    tools: ["voiceflow"],
    outcomes: ["efficiency", "ui-ux"],
    icon: MessageSquare,
    challenge: "Support team was overwhelmed with repetitive questions, leading to slow response times and customer frustration.",
    solution: "Designed a Voiceflow chatbot with natural language understanding, integrated with the knowledge base and ticketing system.",
    result: "70% of tickets resolved automatically, average response time dropped from 4 hours to 30 seconds.",
  },
];

const toolFilters: { value: FilterType; label: string }[] = [
  { value: "all", label: "All Tools" },
  { value: "n8n", label: "n8n" },
  { value: "make", label: "Make" },
  { value: "voiceflow", label: "Voiceflow" },
];

const outcomeFilters: { value: OutcomeType; label: string }[] = [
  { value: "all", label: "All Outcomes" },
  { value: "efficiency", label: "Efficiency" },
  { value: "growth", label: "Growth" },
  { value: "ui-ux", label: "UI/UX" },
];

const ProjectsSection = () => {
  const [toolFilter, setToolFilter] = useState<FilterType>("all");
  const [outcomeFilter, setOutcomeFilter] = useState<OutcomeType>("all");
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  const filteredProjects = projects.filter((project) => {
    const matchesTool = toolFilter === "all" || project.tools.includes(toolFilter);
    const matchesOutcome = outcomeFilter === "all" || project.outcomes.includes(outcomeFilter);
    return matchesTool && matchesOutcome;
  });

  return (
    <section id="projects" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">The Work</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real projects, real impact. See how automation transforms businesses.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <div className="flex gap-2 flex-wrap justify-center">
            {toolFilters.map((filter) => (
              <Button
                key={filter.value}
                variant={toolFilter === filter.value ? "default" : "outline"}
                size="sm"
                onClick={() => setToolFilter(filter.value)}
                className={toolFilter === filter.value ? "bg-gradient-primary" : ""}
              >
                {filter.label}
              </Button>
            ))}
          </div>
          <div className="w-px bg-border hidden sm:block" />
          <div className="flex gap-2 flex-wrap justify-center">
            {outcomeFilters.map((filter) => (
              <Button
                key={filter.value}
                variant={outcomeFilter === filter.value ? "default" : "outline"}
                size="sm"
                onClick={() => setOutcomeFilter(filter.value)}
                className={outcomeFilter === filter.value ? "bg-gradient-primary" : ""}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              className={`hover-lift cursor-pointer border-2 transition-all duration-300 ${
                expandedProject === project.id
                  ? "border-primary shadow-glow col-span-full"
                  : "border-transparent hover:border-primary/30"
              }`}
              onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary">
                    {project.tag}
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <project.icon className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-muted-foreground">{project.impact}</p>
              </CardHeader>

              {expandedProject === project.id && (
                <CardContent className="pt-0 border-t border-border mt-2">
                  <div className="grid md:grid-cols-3 gap-6 pt-6">
                    <div>
                      <h4 className="font-semibold text-sm text-primary mb-2">Challenge</h4>
                      <p className="text-sm text-muted-foreground">{project.challenge}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-primary mb-2">Solution</h4>
                      <p className="text-sm text-muted-foreground">{project.solution}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-primary mb-2">Impact</h4>
                      <p className="text-sm text-muted-foreground">{project.result}</p>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            No projects match the selected filters.
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Discuss Your Project
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
