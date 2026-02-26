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
              I build n8n + Make.com automation systems for SMBs.
            </p>
          </div>

          {/* Story */}
          <div className="prose prose-lg max-w-none text-center">
            <div className="space-y-6 text-muted-foreground">
              <p className="text-lg leading-relaxed">
                I design and build{" "}
                <span className="text-foreground font-medium">n8n + Make.com automation systems</span> that reduce
                manual work, speed up response times, and keep operations from dropping tasks.
              </p>

              <p className="text-lg leading-relaxed">
                I learned automation in the real world, replacing repetitive admin and social workflows with systems
                that actually hold up in day-to-day operations. Today I build{" "}
                <span className="text-foreground font-medium">multi-step automations and RAG-enabled AI agents</span>{" "}
                that behave like a reliable operator in the background.
              </p>

              <p className="text-lg leading-relaxed">Common builds for SMBs:</p>

              <ul className="text-lg leading-relaxed text-left max-w-2xl mx-auto space-y-2 list-disc list-inside">
                <li>
                  <span className="text-foreground font-medium">Inbox triage + drafting</span> — classify, prioritize,
                  route, and draft replies automatically
                </li>
                <li>
                  <span className="text-foreground font-medium">Lead qualification</span> — capture, screen, and brief
                  your sales team with clean handoffs
                </li>
                <li>
                  <span className="text-foreground font-medium">Research + scraping pipelines</span> — surface
                  pre-qualified targets and enrichment on a schedule
                </li>
              </ul>

              <p className="text-lg leading-relaxed mt-6">
                <span className="text-foreground font-medium">
                  If you want automation that actually sticks, I build it like it’s part of your team.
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
