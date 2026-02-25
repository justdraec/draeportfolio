import { motion } from "framer-motion";
import ProcessNodesRow from "./ProcessNodesRow";
import { RetroGrid } from "./ui/retro-grid";

const HowWeWorkSection = () => {
  return (
    <section id="process" className="relative overflow-hidden">
      <RetroGrid
        className="w-full py-24"
        angle={60}
        cellSize={50}
        opacity={0.45}
        lineColor="hsl(150, 100%, 40%)"
      >
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background z-[5] pointer-events-none" />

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

          {/* Flex-based node row — connectors can never misalign */}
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
      </RetroGrid>
    </section>
  );
};

export default HowWeWorkSection;
