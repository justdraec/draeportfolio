import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[hsl(270,20%,8%)]" />
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-[hsl(270,60%,20%,0.1)] blur-[120px]" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">About Me</h2>
            <p className="text-xl text-[hsl(270,30%,70%)] font-medium">
              I'm an AI Automation Specialist Who Builds n8n & Make.com Workflows for SMBs
            </p>
          </div>

          {/* Story */}
          <div className="prose prose-lg max-w-none text-center">
            <div className="space-y-6 text-muted-foreground">
              <p className="text-lg leading-relaxed">
                My path into automation started with a practical problem, not a classroom. As a Social Media Manager, I
                was constantly hunting for ways to eliminate repetitive work. That curiosity led me to AI agents—and I
                quickly realized automation could handle far more than scheduling posts. It could run entire business
                processes.
              </p>

              <p className="text-lg leading-relaxed">
                I went under the hood. I spent months mastering <span className="text-foreground font-medium">n8n</span>{" "}
                and <span className="text-foreground font-medium">Make.com</span>, progressing from simple triggers to
                multi-stage workflows and RAG-powered agentic systems. My background in administrative work and social
                media gives me an edge most automation builders lack:{" "}
                <span className="text-foreground font-medium">I understand how teams actually operate</span>—the messy
                handoffs, the inbox overload, the tasks that quietly consume hours every week.
              </p>

              <p className="text-lg leading-relaxed">
                That perspective shapes the systems I build. My signature solutions for SMBs include:
              </p>

              <ul className="text-lg leading-relaxed text-left max-w-2xl mx-auto space-y-2 list-disc list-inside">
                <li>
                  <span className="text-foreground font-medium">Smart Inbox Managers</span> — RAG agents on n8n that
                  classify, prioritize, and draft replies automatically
                </li>
                <li>
                  <span className="text-foreground font-medium">AI Voice Lead Qualification</span> — Make.com flows that
                  call, screen, and brief your sales team in real-time
                </li>
                <li>
                  <span className="text-foreground font-medium">Research & Scraper Engines</span> — n8n/Make pipelines
                  that surface pre-qualified leads while you sleep
                </li>
              </ul>

              <p className="text-lg leading-relaxed mt-6">
                <span className="text-foreground font-medium">
                  If you're a small–medium business drowning in manual workflows, I design and build n8n & Make.com
                  systems that quietly run your operations in the background.
                </span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
