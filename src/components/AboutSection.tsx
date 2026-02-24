import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
const AboutSection = () => {
  return <section id="about" className="py-24 bg-card/50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
            <p className="text-xl text-foreground/70 font-medium">
              I Bridge the Gap Between Human Operations and Agentic Systems
            </p>
          </div>

          {/* Story */}
          <div className="prose prose-lg max-w-none text-center">
            <div className="space-y-6 text-muted-foreground">
              <p className="text-lg leading-relaxed">My journey into automation didn't start in a classroom; it started with curiosity.

While working as a Social Media Manager, I found myself constantly looking for ways to make my daily tasks more efficient. I wanted to learn a skill that went beyond content, and that’s when I came across the concept of AI Agents. Initially, I just wanted to automate my own social media posting workflows. However, as I dug deeper, I realized that AI could do much more than just schedule posts—it could handle complex business logic.</p>

              <p className="text-lg leading-relaxed">I decided to go "under the hood" and build a foundation in orchestration. I spent months learning Make.com and n8n, moving from simple triggers to building multi-stage workflows and RAG agents.</p>

              <p className="text-lg leading-relaxed">I believe in building systems that actually solve problems. My background in administrative work and social media gives me a practical perspective: I don't just build for the sake of the tech; I build to remove the "friction" in a workday. This approach led me to my first major milestone: developing a Smart Inbox Manager RAG agent for a client to help them regain control over their communication.<span className="text-foreground font-medium">
                understanding organizational friction</span>. I know where bottlenecks hide, 
                how teams actually work (not how they say they work), and most importantly—how to 
                translate messy business logic into clean, autonomous systems.
              </p>

              <p className="text-lg leading-relaxed">
                Today, I help businesses transform their operations with intelligent automation. 
                Whether it's an AI voice agent that qualifies leads, a smart inbox that never 
                misses an important email, or a custom workflow that ties your entire tech stack 
                together—<span className="text-foreground font-medium">I build systems that work 
                while you sleep</span>.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Button size="lg" onClick={() => document.querySelector("#contact")?.scrollIntoView({
            behavior: "smooth"
          })} className="bg-foreground text-background hover:bg-foreground/90 transition-all font-semibold">
              Let's Automate Your Business
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>;
};
export default AboutSection;