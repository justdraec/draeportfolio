import { ArrowRight, Clock, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useRef } from "react";
import n8nHeadpic from "@/assets/n8n-headpic.webp";

const stats = [
  { icon: Clock, value: "500+", label: "Hours Saved" },
  { icon: Users, value: "50+", label: "Leads Generated" },
  { icon: Zap, value: "25+", label: "APIs Integrated" },
];

const HeroSection = () => {
  const auroraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (auroraRef.current) {
        const scrollY = window.scrollY;
        auroraRef.current.style.transform = `translateY(${scrollY * 0.4}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative pt-32 pb-20 overflow-hidden min-h-[90vh] flex items-center">
      {/* Aurora animated background with parallax */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[hsl(270,20%,6%)]" />
        {/* Aurora blobs - parallax container */}
        <div ref={auroraRef} className="absolute inset-0 will-change-transform">
          <div className="aurora-blob aurora-blob-1" />
          <div className="aurora-blob aurora-blob-2" />
          <div className="aurora-blob aurora-blob-3" />
        </div>
        {/* n8n hero image overlay */}
        <div className="absolute inset-0">
          <img
            src={n8nHeadpic}
            alt=""
            className="w-full h-full object-cover opacity-[0.08] mix-blend-screen blur-lg"
            style={{ filter: "hue-rotate(15deg) saturate(0.5) blur(16px)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[hsl(270,20%,6%,0.6)] via-transparent to-[hsl(270,20%,6%,0.8)]" />
        </div>
        {/* Noise overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: '128px 128px'
        }} />
      </div>

      <div className="container px-6 mx-auto text-center relative z-10">
        <div className="inline-flex items-center px-4 py-2 mb-8 text-sm font-medium rounded-full bg-[hsl(270,30%,20%,0.5)] text-[hsl(270,30%,75%)] border border-[hsl(270,30%,30%,0.4)] animate-fade-up">
          <span className="relative flex h-2 w-2 mr-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[hsl(270,60%,60%,0.7)] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[hsl(270,60%,60%)]"></span>
          </span>
          Available for New Projects
        </div>
        
        <h1 className="mb-6 text-5xl font-bold tracking-tight md:text-8xl animate-fade-up animation-delay-100">
          Transform Your Business with <br />
          <span className="hero-text-gradient">Intelligent Automation</span>
        </h1>
        
        <p className="max-w-2xl mx-auto mb-10 text-lg text-muted-foreground animate-fade-up animation-delay-200">
          I design and build agentic AI systems and automated workflows that help 
          businesses save time, scale lead generation, and eliminate friction.
        </p>
        
        <div className="flex flex-col items-center justify-center gap-4 mb-16 sm:flex-row animate-fade-up animation-delay-300">
          <Button size="lg" className="gradient-border-card green-glow-hover bg-[hsl(270,50%,55%)] text-white hover:bg-[hsl(270,50%,48%)] transition-all duration-300 font-semibold" onClick={scrollToProjects}>
            View My Work
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button variant="outline" size="lg" className="gradient-border-card green-glow-hover border-[hsl(270,30%,30%,0.5)] text-[hsl(0,0%,80%)] hover:bg-[hsl(270,20%,15%)] bg-transparent" onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}>
            Discuss Your Project
          </Button>
        </div>
        
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 animate-fade-up animation-delay-400">
          {stats.map((stat, index) => (
            <div key={index} className="gradient-border-card green-glow-hover flex flex-col items-center p-6 rounded-2xl bg-card/50 border border-border hover:border-transparent transition-all duration-300 backdrop-blur-sm">
              <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-xl bg-accent text-[hsl(270,40%,70%)]">
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold mb-1 text-foreground">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
