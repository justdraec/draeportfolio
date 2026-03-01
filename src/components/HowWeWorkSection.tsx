import { motion } from "framer-motion";
import ProcessNodesRow from "./ProcessNodesRow";
import DotPatternCanvas from "./ui/dot-pattern-canvas";

const HowWeWorkSection = () => {
  return (
    <section id="process" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      <DotPatternCanvas className="absolute inset-0 z-[1]" baseOpacity={0.15} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-accent/30 blur-[120px]" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
            Done-for-You Automation in 3 Steps
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A straightforward process designed for busy SMB owners who want results, not complexity.
          </p>
        </motion.div>

        <ProcessNodesRow />

        {/* Deliverables footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground/70">Deliverables included:</span>{" "}
            Workflow diagram · Scenario/flow documentation · Loom walkthrough · Clear next steps
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default HowWeWorkSection;
