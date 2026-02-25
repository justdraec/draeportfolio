import { ArrowRight, Clock, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import n8nHeadpic from "@/assets/n8n-headpic.webp";

const stats = [
  { icon: Clock, value: "500+", label: "Hours Reclaimed", context: "for SMB clients per quarter" },
  { icon: Users, value: "50+", label: "Leads Auto-Qualified", context: "without manual follow-up" },
  { icon: Zap, value: "25+", label: "APIs Integrated", context: "across CRM, email & voice tools" },
];

const HeroSection = () => {
  const { scrollY } = useScroll();
  const auroraY = useTransform(scrollY, [0, 500], [0, 200]);

  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative pt-32 pb-20 overflow-hidden min-h-[90vh] flex items-center">
      {/* Aurora animated background with parallax */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[hsl(270,20%,6%)]" />
        <motion.div style={{ y: auroraY }} className="absolute inset-0 will-change-transform">
          <div className="aurora-blob aurora-blob-1" />
          <div className="aurora-blob aurora-blob-2" />
          <div className="aurora-blob aurora-blob-3" />
        </motion.div>
        <div className="absolute inset-0">
          <img
            src={n8nHeadpic}
            alt=""
            className="w-full h-full object-cover opacity-[0.08] mix-blend-screen blur-lg"
            style={{ filter: "hue-rotate(15deg) saturate(0.5) blur(16px)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[hsl(270,20%,6%,0.6)] via-transparent to-[hsl(270,20%,6%,0.8)]" />
        </div>
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: '128px 128px'
        }} />
      </div>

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
          I design and build AI-powered n8n & Make.com workflows that reclaim hours, 
          improve lead quality, and eliminate manual busywork for small–medium businesses.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.35 }}
          className="flex flex-col items-center justify-center gap-4 mb-16 sm:flex-row"
        >
          <Button size="lg" className="gradient-border-card green-glow-hover bg-[hsl(270,50%,55%)] text-white hover:bg-[hsl(270,50%,48%)] transition-all duration-300 font-semibold" onClick={scrollToProjects}>
            See n8n & Make Case Studies
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button variant="outline" size="lg" className="gradient-border-card green-glow-hover border-[hsl(270,30%,30%,0.5)] text-[hsl(0,0%,80%)] hover:bg-[hsl(270,20%,15%)] bg-transparent" onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}>
            Scope an Automation Project
          </Button>
        </motion.div>
        
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.45 + index * 0.1 }}
              className="gradient-border-card green-glow-hover flex flex-col items-center p-6 rounded-2xl bg-card/50 border border-border hover:border-transparent transition-all duration-300 backdrop-blur-sm"
            >
              <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-xl bg-accent text-[hsl(270,40%,70%)]">
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold mb-1 text-foreground">{stat.value}</div>
              <div className="text-sm font-medium text-foreground/80">{stat.label}</div>
              <div className="text-xs text-muted-foreground mt-1">{stat.context}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
