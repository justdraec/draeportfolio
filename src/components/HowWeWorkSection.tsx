import { motion } from "framer-motion";
import ProcessNodesRow from "./ProcessNodesRow";
import { useSiteContent } from "@/hooks/useSiteContent";

const HowWeWorkSection = () => {
  const { getContent } = useSiteContent();

  const heading = getContent("process", "heading", "Done-for-You Automation in 3 Steps");
  const subtitle = getContent("process", "subtitle", "A straightforward process designed for busy SMB owners who want results, not complexity.");
  const deliverables = getContent("process", "deliverables", "Workflow diagram · Scenario/flow documentation · Loom walkthrough · Clear next steps");

  return (
    <section id="process" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-background" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-5xl md:text-7xl uppercase tracking-wide mb-4 text-foreground">
            {heading}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {subtitle}
          </p>
        </motion.div>

        <ProcessNodesRow />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground/70">Deliverables included:</span>{" "}
            {deliverables}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default HowWeWorkSection;
