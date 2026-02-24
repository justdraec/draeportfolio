import { ArrowRight, Clock, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { icon: Clock, value: "500+", label: "Hours Saved" },
  { icon: Users, value: "50+", label: "Leads Generated" },
  { icon: Zap, value: "25+", label: "APIs Integrated" },
];

const HeroSection = () => {
  const scrollToProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="container px-6 mx-auto text-center">
        <div className="inline-flex items-center px-4 py-2 mb-8 text-sm font-medium rounded-full bg-primary/10 text-primary animate-fade-up">
          <span className="relative flex h-2 w-2 mr-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Available for New Projects
        </div>
        
        <h1 className="mb-6 text-5xl font-bold tracking-tight md:text-7xl animate-fade-up animation-delay-100">
          Transform Your Business with <br />
          <span className="text-gradient">Intelligent Automation</span>
        </h1>
        
        <p className="max-w-2xl mx-auto mb-10 text-lg text-muted-foreground animate-fade-up animation-delay-200">
          I design and build agentic AI systems and automated workflows that help 
          businesses save time, scale lead generation, and eliminate friction.
        </p>
        
        <div className="flex flex-col items-center justify-center gap-4 mb-16 sm:flex-row animate-fade-up animation-delay-300">
          <Button size="lg" className="bg-gradient-primary hover:shadow-glow transition-all duration-300" onClick={scrollToProjects}>
            View My Work
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button variant="outline" size="lg" onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}>
            Discuss Your Project
          </Button>
        </div>
        
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 animate-fade-up animation-delay-400">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center p-6 rounded-2xl bg-secondary/50 border border-border hover:shadow-elegant transition-all duration-300">
              <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-xl bg-primary/10 text-primary">
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;