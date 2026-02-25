import { motion } from "framer-motion";
import ProcessNodesRow from "./ProcessNodesRow";
import { RetroGrid } from "./ui/retro-grid";

const HowWeWorkSection = () => {
  return (
    <section id="process" className="relative overflow-hidden">
      {/* Pulsing neon glow border */}
      <style>{`
        @keyframes neon-border-pulse {
          0%, 100% { opacity: 0.4; box-shadow: inset 0 0 30px hsla(150,100%,40%,0.08), 0 0 20px hsla(150,100%,40%,0.05); }
          50% { opacity: 1; box-shadow: inset 0 0 60px hsla(150,100%,40%,0.12), 0 0 40px hsla(150,100%,40%,0.1); }
        }
      `}</style>
      <div
        className="absolute inset-0 rounded-none pointer-events-none z-20"
        style={{
          border: "1px solid hsla(150,100%,45%,0.15)",
          animation: "neon-border-pulse 3s ease-in-out infinite",
        }}
      />

      <RetroGrid
        className="w-full py-24"
        angle={60}
        cellSize={50}
        opacity={0.45}
        lineColor="hsl(150, 100%, 40%)"
      >
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(270,20%,8%)] via-background/40 to-background z-[5] pointer-events-none" />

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
      </RetroGrid>

      {/* Bottom fade-out — blends into contact bg */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-b from-transparent via-[hsl(270,20%,8%,0.6)] to-[hsl(270,20%,8%)] z-30 pointer-events-none" />
    </section>
  );
};

export default HowWeWorkSection;
