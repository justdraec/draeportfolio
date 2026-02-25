import { motion } from "framer-motion";
import { MessageSquare, Wrench, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    number: "01",
    title: "Map Your Process",
    description:
      "A 30–45 minute call where I learn your current workflow, tools, and bottlenecks. We identify the highest-impact automation opportunity for your business.",
  },
  {
    icon: Wrench,
    number: "02",
    title: "Design & Build in n8n / Make",
    description:
      "I design and implement a production-ready workflow in n8n or Make.com that automates the process—integrating with your existing tools wherever possible.",
  },
  {
    icon: CheckCircle,
    number: "03",
    title: "Test, Refine & Hand-off",
    description:
      "We test with real data, handle edge cases, and I hand over full documentation: workflow diagram, scenario docs, and a Loom walkthrough so your team can manage it independently.",
  },
];

const HowWeWorkSection = () => {
  return (
    <section id="process" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[hsl(270,20%,8%)]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-[hsl(270,60%,20%,0.08)] blur-[120px]" />

      <div className="container mx-auto px-6 relative z-10">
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

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
          className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
              }}
              className="gradient-border-card green-glow-hover relative p-8 rounded-2xl bg-card/50 border border-border hover:border-transparent transition-all duration-300 backdrop-blur-sm text-center"
            >
              <div className="text-xs font-bold text-[hsl(270,30%,55%)] tracking-widest mb-4">
                STEP {step.number}
              </div>
              <div className="flex items-center justify-center w-14 h-14 mx-auto mb-5 rounded-xl bg-accent text-[hsl(270,40%,70%)]">
                <step.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-sm text-[hsl(270,30%,55%)]">
            <span className="font-medium text-[hsl(270,30%,70%)]">Deliverables included:</span>{" "}
            Workflow diagram · Scenario/flow documentation · Loom walkthrough · Clear next steps for extensions
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default HowWeWorkSection;
