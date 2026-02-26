import { ArrowRight, Clock, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import GradientHeroBackground from "@/components/ui/gradient-hero-background";

const HeroSection = () => {
  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative pt-32 pb-20 overflow-hidden min-h-[90vh] flex items-center">
      {/* Animated gradient background */}
      <GradientHeroBackground />

      <div className="container px-6 mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="inline-flex items-center px-4 py-2 mb-8 text-sm font-medium rounded-full bg-[hsl(270,30%,20%,0.5)] text-[hsl(270,30%,75%)] border border-[hsl(270,30%,30%,0.4)]">
            <span className="relative flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[hsl(270,60%,60%,0.7)] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[hsl(270,60%,60%)]"></span>
            </span>
            AI Automation · n8n & Make.com
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="mb-6 text-5xl font-bold tracking-tight md:text-8xl"
        >
          AI Automation <br />
          <span className="hero-text-gradient">for SMBs</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
          className="max-w-xl mx-auto mb-3 text-lg text-[hsl(270,30%,70%)] font-medium"
        >
          Specializing in n8n & Make.com workflows
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.25 }}
          className="max-w-2xl mx-auto mb-10 text-lg text-muted-foreground"
        >
          I design and build AI-powered n8n & Make.com workflows that reclaim hours, improve lead quality, and eliminate
          manual busywork for small–medium businesses.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.35 }}
          className="flex flex-col items-center justify-center gap-4 mb-16 sm:flex-row"
        >
          <Button
            size="lg"
            className="gradient-border-card green-glow-hover bg-[hsl(270,50%,55%)] text-white hover:bg-[hsl(270,50%,48%)] transition-all duration-300 font-semibold"
            onClick={scrollToProjects}
          >
            See n8n & Make Case Studies
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="gradient-border-card green-glow-hover border-[hsl(270,30%,30%,0.5)] text-[hsl(0,0%,80%)] hover:bg-[hsl(270,20%,15%)] bg-transparent"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Scope an Automation Project
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
