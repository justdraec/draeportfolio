import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
            <p className="text-xl text-primary font-medium">
              I Bridge the Gap Between Human Operations and Agentic Systems
            </p>
          </div>

          {/* Story */}
          <div className="prose prose-lg max-w-none text-center">
            <div className="space-y-6 text-muted-foreground">
              <p className="text-lg leading-relaxed">
                My journey into AI automation started in an unexpected place: the HR department. 
                After years of managing administrative workflows, I saw firsthand how much time 
                was lost to repetitive tasks—tasks that were begging to be automated.
              </p>

              <p className="text-lg leading-relaxed">
                That frustration became my mission. I dove deep into no-code automation platforms, 
                taught myself to think in workflows, and discovered the power of AI agents to handle 
                complex, multi-step processes that once required entire teams.
              </p>

              <p className="text-lg leading-relaxed">
                What sets me apart is my background in <span className="text-foreground font-medium">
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
            <Button
              size="lg"
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-glow"
            >
              Let's Automate Your Business
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
