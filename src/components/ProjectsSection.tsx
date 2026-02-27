import { useState } from "react";
import { ArrowRight, Mail, Mic, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Particles } from "@/components/ui/particles";
import TechStackLogos, { TechStackKey } from "@/components/TechStackLogos";
import workflowInboxManager from "@/assets/workflow-inbox-manager.png";
import workflowVoiceAgent from "@/assets/workflow-voice-agent.png";
import workflowMarketScraper from "@/assets/workflow-market-scraper.png";
import workflowOpportunitySurfacer from "@/assets/workflow-opportunity-surfacer.png";

type FilterType = "all" | "n8n" | "make";

interface Project {
  id: string;
  tag: string;
  title: string;
  impact: string;
  tools: FilterType[];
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
    tag: "Operations · Communication",
    title: "Smart Inbox Manager (RAG Agent)",
    impact: "60% faster response time · 8 hrs/week reclaimed",
    tools: ["n8n"],
    icon: Mail,
    workflowImage: workflowInboxManager,
    techStack: ["n8n", "openai", "outlook"],
    challenge:
      "A high-volume executive was losing 10+ hours a week to inbox friction sorting junk, identifying high-priority leads, and drafting repetitive responses. Traditional rules-based filters couldn't handle the nuance of real business inquiries.",
    solution: [
      "Stage 1: Noise Reduction — n8n orchestrates an automated cleaning pipeline that strips newsletters and low-value notifications before they reach the executive.",
      'Stage 2: Semantic Classification — An OpenAI-powered agent within n8n analyzes intent ("New Lead," "Client Query," "Urgent Problem") and tags each email in Outlook.',
      "Stage 3: Contextual Drafting — For every valid inquiry, n8n triggers a drafting agent that generates replies based on the executive's past communication style.",
    ],
    result:
      "Reduced Time-to-First-Response by 60% and reclaimed 8 hours of deep-work time per week, allowing the client to focus on revenue-generating activities instead of inbox triage.",
  },
  {
    id: "voice-agent",
    tag: "Lead Gen · Sales",
    title: "AI Voice Lead Qualification & CRM Sync",
    impact: "Eliminated the follow-up gap · 100% qualified pipeline",
    tools: ["make"],
    icon: Mic,
    workflowImage: workflowVoiceAgent,
    techStack: ["make", "vapi", "openai", "googlesheets", "apify"],
    challenge:
      "A service-based agency was losing speed-to-lead momentum. The delay between form submission and a human callback turned warm leads cold. They needed instant qualification and a ready-to-close briefing for the sales team.",
    solution: [
      "Instant Outbound Trigger — A Make.com scenario fires a Vapi outbound call within seconds of form submission, catching leads at peak intent.",
      "Automated Qualification & Recording — The AI agent screens leads against custom business criteria. The call is recorded and transcribed in real-time via Make.com.",
      "Post-Call Intelligence — An OpenAI module within the Make.com scenario analyzes the transcript, generating a concise Call Summary with pain points, budget signals, and urgency level.",
      "CRM & Sales Notification — Qualified leads are automatically pushed into the CRM with call recordings and summaries attached. Sales gets instant Slack/Email alerts with full context.",
    ],
    result:
      "Eliminated the follow-up gap entirely. The sales team now spends time exclusively on pre-qualified leads, each armed with a full context summary, reducing time-to-close and increasing conversion rates.",
  },
  {
    id: "market-scraper",
    tag: "Lead Gen · Research",
    title: "Business Website Scraper & Lead Engine",
    impact: "Manual research → 24/7 automated lead machine",
    tools: ["make"],
    icon: Search,
    workflowImage: workflowMarketScraper,
    techStack: ["make", "apify", "openai", "googlesheets"],
    challenge:
      "Identifying SMBs that haven't adopted AI automation is a needle-in-a-haystack problem. Manually auditing hundreds of websites to assess automation maturity is slow, inconsistent, and impossible to scale.",
    solution: [
      "Large-Scale Extraction — A Make.com scenario triggers Apify to scrape business data across targeted verticals in the United States.",
      "Automated Website Auditing — For every business found, Make.com routes the website to an OpenAI (GPT-4o) module that performs a semantic audit of the site's source code and feature set.",
      "Qualification Logic — If the AI detects no existing automation or AI features, the lead is flagged as a high-priority opportunity. Businesses already using AI are filtered out.",
      'Segmented Data Routing — Make.com Routers sort qualified leads into a Google Sheet, separating "Ready for Outreach" and "Already Automated" into distinct tabs.',
    ],
    result:
      "Transformed a manual research process into a 24/7 lead engine. Instead of guessing who needs automation, the client now has a pre-vetted list of SMBs that are factually behind on AI ready for a targeted proposal.",
  },
  {
    id: "opportunity-surfacer",
    tag: "Lead Gen · Recruitment",
    title: "LinkedIn Opportunity Surfacer",
    impact: "Hours of daily research → fully automated pipeline",
    tools: ["n8n"],
    icon: Search,
    workflowImage: workflowOpportunitySurfacer,
    techStack: ["n8n", "apify", "openai", "googlesheets"],
    challenge:
      "Finding job posts that match a client's target title and salary range is a tedious manual process. Scrolling through hundreds of LinkedIn listings wastes hours daily, and without proper qualification most leads are irrelevant.",
    solution: [
      "Daily Automated Scraping — n8n triggers Apify's LinkedIn Job Scraper on a daily schedule, extracting posts matching the client's target criteria automatically.",
      "High-Value Filtering — n8n normalizes and deduplicates scraped data by Job URL before storing raw results to the database.",
      "AI-Powered Qualification — Each post is routed through an OpenAI-powered Lead Qualifier Agent within n8n that evaluates alignment with the client's profession, salary range, and preferences.",
      "Qualified Lead Routing — Only leads passing AI qualification are stored as high-quality opportunities in Google Sheets and synced to the CRM, with automatic deduplication.",
    ],
    result:
      "Transformed hours-long daily research into a fully automated pipeline delivering only high-quality, pre-qualified opportunities aligned with each client's professional profile.",
  },
];

const toolFilters: { value: FilterType; label: string; color?: string }[] = [
  { value: "all", label: "All Projects" },
  { value: "n8n", label: "n8n", color: "n8n" },
  { value: "make", label: "Make.com", color: "make" },
];

const getToolButtonClasses = (filter: (typeof toolFilters)[0], isActive: boolean) => {
  if (!isActive) return "border-[hsl(0,0%,100%,0.1)] text-[hsl(0,0%,55%)] hover:text-[hsl(0,0%,80%)] bg-transparent";
  if (filter.color === "n8n") return "bg-[hsl(15,90%,55%)] text-white border-transparent hover:bg-[hsl(15,90%,50%)]";
  if (filter.color === "make")
    return "bg-[hsl(270,100%,45%)] text-white border-transparent hover:bg-[hsl(270,100%,40%)]";
  return "bg-[hsl(0,0%,20%)] text-[hsl(0,0%,90%)] border-transparent";
};

const ease = [0.25, 0.1, 0.25, 1] as const;

const expandContentVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease, staggerChildren: 0.06 },
  },
  exit: {
    opacity: 0,
    y: 8,
    transition: { duration: 0.2, ease },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease } },
  exit: { opacity: 0, y: 6, transition: { duration: 0.15 } },
};

// Staggered grid variants for scroll reveal
const gridContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardRevealVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const ProjectsSection = () => {
  const [toolFilter, setToolFilter] = useState<FilterType>("all");
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  const filteredProjects =
    toolFilter === "all" ? projects : projects.filter((project) => project.tools.includes(toolFilter));

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Particles canvas background */}
      <div className="absolute inset-0 bg-[hsl(270,20%,6%)]" />
      <Particles
        className="absolute inset-0"
        quantity={120}
        staticity={40}
        ease={60}
        size={0.5}
        color="#a78bfa"
        vx={0.02}
        vy={0.01}
      />
      {/* Vignette overlay for readability */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 30%, hsl(270 20% 6% / 0.8) 100%)",
        }}
      />

      {/* n8n animated gradient background */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${toolFilter === "n8n" ? "opacity-40" : "opacity-0 pointer-events-none"}`}
      >
        <div
          className="absolute inset-0 animate-n8n-gradient bg-[length:400%_400%]"
          style={{
            background:
              "linear-gradient(135deg, hsl(15,90%,25%), hsl(30,80%,20%), hsl(0,70%,18%), hsl(20,85%,22%), hsl(15,90%,25%))",
            backgroundSize: "400% 400%",
          }}
        />
        <div className="absolute inset-0 bg-[hsl(270,20%,8%,0.6)]" />
      </div>

      {/* Make animated gradient background */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${toolFilter === "make" ? "opacity-40" : "opacity-0 pointer-events-none"}`}
      >
        <div
          className="absolute inset-0 animate-n8n-gradient bg-[length:400%_400%]"
          style={{
            background:
              "linear-gradient(135deg, hsl(270,100%,30%), hsl(280,80%,22%), hsl(260,90%,20%), hsl(290,85%,25%), hsl(270,100%,30%))",
            backgroundSize: "400% 400%",
          }}
        />
        <div className="absolute inset-0 bg-[hsl(270,20%,8%,0.6)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header — fades in on scroll */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-[hsl(0,0%,90%)]">Case Studies</h2>
          <p className="text-[hsl(0,0%,55%)] text-lg max-w-2xl mx-auto">
            I specialize in building and maintaining n8n & Make.com workflows for operations, lead generation, and
            communication—purpose-built for small–medium businesses.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex gap-3 justify-center mb-12">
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

        {/* Project Cards — staggered reveal on scroll */}
        <motion.div
          key={toolFilter}
          className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto"
          variants={gridContainerVariants}
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const isExpanded = expandedProject === project.id;
              return (
                <motion.div
                  key={project.id}
                  layout
                  variants={cardRevealVariants}
                  transition={{ layout: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] } }}
                  className={isExpanded ? "col-span-full" : ""}
                >
                  <Card
                    className={`group gradient-border-card green-line-card green-glow-hover cursor-pointer transform-gpu transition-all duration-200 ease-out bg-[hsl(270,15%,12%,0.6)] backdrop-blur-sm ${
                      isExpanded
                        ? "border-[hsl(270,50%,50%,0.4)] shadow-[0_0_40px_hsl(270,50%,40%,0.15)]"
                        : "border-[hsl(270,20%,25%,0.5)] hover:border-transparent hover:-translate-y-1.5 hover:scale-[1.03] hover:shadow-[0_18px_45px_hsl(0,0%,0%,0.65)] focus-visible:-translate-y-1.5 focus-visible:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(150,70%,45%)]"
                    }`}
                    onClick={() => setExpandedProject(isExpanded ? null : project.id)}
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
                      <h3 className="text-xl font-semibold mb-2 text-[hsl(0,0%,90%)] group-hover:text-[hsl(0,0%,98%)] transition-colors duration-200">
                        {project.title}
                      </h3>
                      <p className="text-[hsl(0,0%,55%)] mb-3 group-hover:text-[hsl(0,0%,65%)] transition-colors duration-200">
                        {project.impact}
                      </p>
                      <div className="flex items-center justify-between">
                        <TechStackLogos techs={project.techStack} />
                        {!isExpanded && (
                          <span className="text-xs font-medium text-[hsl(150,70%,45%)] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-1 shrink-0">
                            View details <ArrowRight className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                    </CardHeader>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          key="content"
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          variants={expandContentVariants}
                        >
                          <CardContent className="pt-0 border-t border-[hsl(270,20%,25%,0.5)] mt-2">
                            <motion.div
                              initial={{ opacity: 0, y: -10, scale: 0.98 }}
                              animate={{
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                transition: { duration: 0.3, ease: [0.0, 0.0, 0.2, 1] as const, delay: 0.05 },
                              }}
                              exit={{ opacity: 0, y: -8, scale: 0.98, transition: { duration: 0.18 } }}
                              className="mt-6 mb-6 rounded-lg overflow-hidden border border-[hsl(270,20%,25%,0.5)]"
                            >
                              <img
                                src={project.workflowImage}
                                alt={`${project.title} workflow`}
                                className="w-full h-auto"
                              />
                            </motion.div>

                            <div className="grid md:grid-cols-3 gap-6">
                              <motion.div variants={childVariants}>
                                <h4 className="font-semibold text-sm text-[hsl(0,0%,85%)] mb-2">The Challenge</h4>
                                <p className="text-sm text-[hsl(0,0%,50%)]">{project.challenge}</p>
                              </motion.div>
                              <motion.div variants={childVariants}>
                                <h4 className="font-semibold text-sm text-[hsl(0,0%,85%)] mb-2">The Solution</h4>
                                <ul className="space-y-2">
                                  {project.solution.map((step, index) => (
                                    <li key={index} className="text-sm text-[hsl(0,0%,50%)]">
                                      {step}
                                    </li>
                                  ))}
                                </ul>
                              </motion.div>
                              <motion.div variants={childVariants}>
                                <h4 className="font-semibold text-sm text-[hsl(0,0%,85%)] mb-2">The Impact</h4>
                                <p className="text-sm text-[hsl(0,0%,50%)]">{project.result}</p>
                              </motion.div>
                            </div>
                          </CardContent>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12 text-[hsl(0,0%,50%)]">No projects match the selected filters.</div>
        )}

        {/* CTA */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="gradient-border-card border-[hsl(270,30%,35%,0.5)] text-[hsl(0,0%,80%)] hover:text-white hover:border-transparent bg-transparent transition-all"
          >
            Discuss an n8n / Make Automation for Your Business
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
