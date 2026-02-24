import { useState } from "react";
import { ArrowRight, Mail, Mic, Search } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import TechStackLogos, { TechStackKey } from "@/components/TechStackLogos";
import workflowInboxManager from "@/assets/workflow-inbox-manager.png";
import workflowVoiceAgent from "@/assets/workflow-voice-agent.png";
import workflowMarketScraper from "@/assets/workflow-market-scraper.png";
import workflowOpportunitySurfacer from "@/assets/workflow-opportunity-surfacer.png";

type FilterType = "all" | "n8n" | "make";
type OutcomeType = "all" | "efficiency" | "growth";

interface Project {
  id: string;
  tag: string;
  title: string;
  impact: string;
  tools: FilterType[];
  outcomes: OutcomeType[];
  icon: React.ElementType;
  challenge: string;
  solution: string[];
  result: string;
  workflowImage: string;
  techStack: TechStackKey[];
}

const projects: Project[] = [
  {
    id: "smart-inbox",
    tag: "Agentic AI",
    title: "The Agentic Inbox Manager",
    impact: "Reduced Time-to-First-Response by 60%",
    tools: ["n8n"],
    outcomes: ["efficiency"],
    icon: Mail,
    workflowImage: workflowInboxManager,
    techStack: ["n8n", "openai", "outlook"],
    challenge: "A high-volume executive was losing 10+ hours a week to \"inbox friction\"—sorting junk, identifying high-priority leads, and drafting repetitive responses. Traditional filters were too rigid to handle the nuance of business inquiries.",
    solution: [
      "Stage 1: Noise Reduction — Automated cleaning that strips out newsletters and \"low-value\" notifications before they reach the human eye.",
      "Stage 2: Semantic Classification — The AI analyzes intent (e.g., \"New Lead,\" \"Current Client Query,\" \"Urgent Problem\") and tags the email accordingly in Outlook.",
      "Stage 3: Contextual Drafting — For every valid inquiry, the agent generates a high-quality draft reply based on the executive's past communication style."
    ],
    result: "Reduced \"Time-to-First-Response\" by 60% and reclaimed 8 hours of deep-work time per week for the client.",
  },
  {
    id: "voice-agent",
    tag: "Lead Gen",
    title: "AI Voice Lead Qualification & CRM Sync",
    impact: "Eliminated the \"follow-up gap\" entirely",
    tools: ["make"],
    outcomes: ["growth"],
    icon: Mic,
    workflowImage: workflowVoiceAgent,
    techStack: ["make", "vapi", "openai", "googlesheets", "apify"],
    challenge: "A service-based agency was losing \"speed-to-lead\" momentum. Potential clients would fill out forms, but the delay between the form submission and a human callback resulted in cold leads. They needed a system that could qualify leads instantly and deliver a \"ready-to-close\" briefing to the sales team.",
    solution: [
      "Instant Outbound Trigger — The moment a lead submits a form, a Make.com scenario triggers a Vapi outbound call within seconds, catching the lead while their intent is at its highest.",
      "Automated Qualification & Recording — The AI agent screens the lead based on custom business criteria. The entire call is recorded and transcribed in real-time.",
      "Post-Call Intelligence — Using an OpenAI module within Make.com, the system analyzes the transcript to generate a concise Call Summary, highlighting the lead's pain points, budget, and urgency.",
      "CRM & Sales Notification — Qualified leads are automatically pushed into the CRM with the call recording and summary attached. The sales team receives instant Slack/Email alerts with everything they need to close."
    ],
    result: "Eliminated the \"follow-up gap\" entirely. The sales team now only spends time on 100% qualified leads, armed with a full context summary for every conversation.",
  },
  {
    id: "market-scraper",
    tag: "Lead Gen",
    title: "Business Website Scraper",
    impact: "Transformed manual research into a 24/7 lead machine",
    tools: ["make"],
    outcomes: ["growth"],
    icon: Search,
    workflowImage: workflowMarketScraper,
    techStack: ["make", "apify", "openai", "googlesheets"],
    challenge: "Identifying high-potential leads for AI automation services is often a \"needle in a haystack\" problem. Manually checking hundreds of websites to see if a business is already using AI is incredibly slow and inefficient.",
    solution: [
      "Large-Scale Extraction — Using Apify integrations, the workflow scrapes business data for House Remodelers across the United States.",
      "Automated Website Auditing — For every business identified, the system visits their website. I integrated OpenAI (GPT-4o) to perform a semantic audit of the site's source code and content.",
      "The Qualification Logic — If the AI detects no existing AI integrations or automation features, the lead is marked as a high-priority opportunity. If the business already has AI features, they are filtered out.",
      "Segmented Data Routing — The system uses Routers to automatically sort these leads into a Google Sheet, keeping \"Qualified\" and \"Non-Qualified\" prospects in separate tabs for targeted outreach."
    ],
    result: "This engine transformed a manual research process into a 24/7 lead machine. Instead of guessing who needs help, I have a pre-vetted list of businesses that are factually behind on the AI curve and ready for an automation proposal.",
  },
  {
    id: "opportunity-surfacer",
    tag: "Lead Gen",
    title: "LinkedIn Opportunity Surfacer",
    impact: "Saves hours of manual job post research daily",
    tools: ["n8n"],
    outcomes: ["growth"],
    icon: Search,
    workflowImage: workflowOpportunitySurfacer,
    techStack: ["n8n", "apify", "openai", "googlesheets"],
    challenge: "Finding high-quality job posts that match a client's preferred Job Title and Salary Range is a tedious, manual process. Scrolling through hundreds of LinkedIn listings wastes hours every day, and without proper qualification, most leads are irrelevant or low-value.",
    solution: [
      "Daily Automated Scraping — Using Apify's LinkedIn Job Scraper triggered on a daily schedule via n8n, the system extracts job posts matching the client's target criteria automatically.",
      "High-Value Filtering & Normalization — Scraped data is normalized and filtered by job title relevance. Duplicates are removed by Job URL before storing raw results to the database.",
      "AI-Powered Lead Qualification — Each job post is run through an OpenAI-powered Lead Qualifier Agent that evaluates alignment with the client's profession, salary range, and preferences with exact accuracy.",
      "Qualified Lead Routing — Only leads that pass the AI qualification are stored as high-quality opportunities in Google Sheets and synced to the CRM, with automatic deduplication to prevent redundant outreach."
    ],
    result: "Transformed a manual, hours-long daily research process into a fully automated pipeline that delivers only high-quality, pre-qualified job opportunities aligned with each client's professional profile.",
  },
];

const toolFilters: { value: FilterType; label: string; color?: string }[] = [
  { value: "all", label: "All Tools" },
  { value: "n8n", label: "n8n", color: "n8n" },
  { value: "make", label: "Make", color: "make" },
];

const outcomeFilters: { value: OutcomeType; label: string }[] = [
  { value: "all", label: "All Outcomes" },
  { value: "efficiency", label: "Efficiency" },
  { value: "growth", label: "Growth" },
];

const getToolButtonClasses = (filter: typeof toolFilters[0], isActive: boolean) => {
  if (!isActive) return "border-[hsl(0,0%,100%,0.1)] text-[hsl(0,0%,55%)] hover:text-[hsl(0,0%,80%)] bg-transparent";
  if (filter.color === "n8n") return "bg-[hsl(15,90%,55%)] text-white border-transparent hover:bg-[hsl(15,90%,50%)]";
  if (filter.color === "make") return "bg-[hsl(270,100%,45%)] text-white border-transparent hover:bg-[hsl(270,100%,40%)]";
  return "bg-[hsl(0,0%,90%)] text-[hsl(0,0%,5%)] border-transparent";
};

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
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Purple gradient background */}
      <div className="absolute inset-0 bg-[hsl(270,20%,8%)]" />
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-[hsl(270,60%,20%,0.15)] blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-[hsl(320,50%,20%,0.1)] blur-[100px]" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-[hsl(0,0%,90%)]">The Work</h2>
          <p className="text-[hsl(0,0%,55%)] text-lg max-w-2xl mx-auto">
            Real projects, real impact. See how automation transforms businesses.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <div className="flex gap-2 flex-wrap justify-center">
            {toolFilters.map((filter) => (
              <Button
                key={filter.value}
                variant="outline"
                size="sm"
                onClick={() => setToolFilter(filter.value)}
                className={`gradient-border-card ${getToolButtonClasses(filter, toolFilter === filter.value)}`}
              >
                {filter.label}
              </Button>
            ))}
          </div>
          <div className="w-px bg-[hsl(0,0%,100%,0.1)] hidden sm:block" />
          <div className="flex gap-2 flex-wrap justify-center">
            {outcomeFilters.map((filter) => (
              <Button
                key={filter.value}
                variant="outline"
                size="sm"
                onClick={() => setOutcomeFilter(filter.value)}
                className={`gradient-border-card ${outcomeFilter === filter.value
                  ? "bg-[hsl(0,0%,90%)] text-[hsl(0,0%,5%)] border-transparent"
                  : "border-[hsl(0,0%,100%,0.1)] text-[hsl(0,0%,55%)] hover:text-[hsl(0,0%,80%)] bg-transparent"
                }`}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              className={`gradient-border-card green-line-card green-glow-hover hover-lift cursor-pointer transition-all duration-300 bg-[hsl(270,15%,12%,0.6)] backdrop-blur-sm ${
                expandedProject === project.id
                  ? "border-[hsl(270,50%,50%,0.4)] shadow-[0_0_40px_hsl(270,50%,40%,0.15)] col-span-full"
                  : "border-[hsl(270,20%,25%,0.5)] hover:border-transparent"
              }`}
              onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs font-medium px-3 py-1 rounded-full bg-[hsl(270,30%,20%,0.5)] text-[hsl(270,30%,70%)] border border-[hsl(270,30%,30%,0.4)]">
                    {project.tag}
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-[hsl(270,20%,18%)] flex items-center justify-center text-[hsl(270,30%,70%)]">
                    <project.icon className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-[hsl(0,0%,90%)]">{project.title}</h3>
                <p className="text-[hsl(0,0%,55%)] mb-3">{project.impact}</p>
                <TechStackLogos techs={project.techStack} />
              </CardHeader>

              {expandedProject === project.id && (
                <CardContent className="pt-0 border-t border-[hsl(270,20%,25%,0.5)] mt-2">
                  <div className="mt-6 mb-6 rounded-lg overflow-hidden border border-[hsl(270,20%,25%,0.5)]">
                    <img 
                      src={project.workflowImage} 
                      alt={`${project.title} workflow`}
                      className="w-full h-auto"
                    />
                  </div>
                  
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <h4 className="font-semibold text-sm text-[hsl(0,0%,85%)] mb-2">The Challenge</h4>
                      <p className="text-sm text-[hsl(0,0%,50%)]">{project.challenge}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-[hsl(0,0%,85%)] mb-2">The Solution</h4>
                      <ul className="space-y-2">
                        {project.solution.map((step, index) => (
                          <li key={index} className="text-sm text-[hsl(0,0%,50%)]">
                            {step}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-[hsl(0,0%,85%)] mb-2">The Impact</h4>
                      <p className="text-sm text-[hsl(0,0%,50%)]">{project.result}</p>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12 text-[hsl(0,0%,50%)]">
            No projects match the selected filters.
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="border-[hsl(270,30%,35%,0.5)] text-[hsl(0,0%,80%)] hover:bg-[hsl(270,50%,55%)] hover:text-white hover:border-transparent bg-transparent transition-all"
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
