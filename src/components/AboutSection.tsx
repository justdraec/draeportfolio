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
                I design and build n8n + Make.com automation systems for SMBs that reduce labor, speed up response time,
                and prevent work from falling through the cracks.
              </p>

              <p className="text-lg leading-relaxed">
                I learned automation in the real world, not in theory, by replacing repetitive tasks in day-to-day
                operations. Now I build AI-assisted workflows and RAG agents that handle inbox triage, lead
                qualification, and ongoing research automatically.
              </p>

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
