import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Wrench, CheckCircle, Check, type LucideIcon } from "lucide-react";

/* ── Tunables ─────────────────────────────────────────────── */
const LINE_COLOR = "hsl(150, 100%, 50%)"; // #00ff9a
const NODE_SIZE = 72;
const PULSE_DUR = 1.6;
const PACKET_DUR = 2.2;

interface Step {
  icon: LucideIcon;
  number: string;
  title: string;
  description: string;
}

const steps: Step[] = [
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

/* ── Connector (lives INSIDE the flex row, uses flex-1) ──── */
const Connector = ({ active, segIndex }: { active: boolean; segIndex: number }) => {
  return (
    <div className="hidden md:flex flex-1 items-center self-center relative min-w-[40px]">
      {/* Idle dashed line — always visible */}
      <div
        className="w-full h-[2px] rounded-full"
        style={{
          backgroundImage: `repeating-linear-gradient(90deg, hsla(150,100%,50%,0.15) 0px, hsla(150,100%,50%,0.15) 6px, transparent 6px, transparent 10px)`,
        }}
      />

      {/* Active glow line — draws on hover */}
      <motion.div
        className="absolute inset-y-0 left-0 flex items-center pointer-events-none"
        style={{ width: "100%", transformOrigin: "left center" }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: active ? 1 : 0 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: segIndex * 0.15 }}
      >
        <div
          className="w-full h-[3.5px] rounded-full"
          style={{
            background: LINE_COLOR,
            boxShadow: `0 0 8px ${LINE_COLOR}, 0 0 16px hsla(150,100%,50%,0.3)`,
          }}
        />
      </motion.div>

      {/* Traveling packet */}
      <AnimatePresence>
        {active && <TravelingPacket duration={PACKET_DUR} />}
      </AnimatePresence>

      {/* Port dots at each end — part of the connector, always centered */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full border-2 transition-all duration-300"
        style={{
          backgroundColor: active ? LINE_COLOR : "hsl(150, 10%, 14%)",
          borderColor: active ? LINE_COLOR : "hsl(150, 10%, 22%)",
          boxShadow: active ? `0 0 8px ${LINE_COLOR}` : "none",
          opacity: active ? 1 : 0.35,
        }}
      />
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3 h-3 rounded-full border-2 transition-all duration-300"
        style={{
          backgroundColor: active ? LINE_COLOR : "hsl(150, 10%, 14%)",
          borderColor: active ? LINE_COLOR : "hsl(150, 10%, 22%)",
          boxShadow: active ? `0 0 8px ${LINE_COLOR}` : "none",
          opacity: active ? 1 : 0.35,
        }}
      />
    </div>
  );
};

/* ── Mobile vertical connector ───────────────────────────── */
const VerticalConnector = ({ active, segIndex }: { active: boolean; segIndex: number }) => {
  return (
    <div className="flex md:hidden justify-center relative h-10">
      {/* Idle dashed line */}
      <div
        className="w-[2px] h-full rounded-full"
        style={{
          backgroundImage: `repeating-linear-gradient(180deg, hsla(150,100%,50%,0.15) 0px, hsla(150,100%,50%,0.15) 6px, transparent 6px, transparent 10px)`,
        }}
      />

      {/* Active glow line */}
      <motion.div
        className="absolute inset-x-0 top-0 flex justify-center pointer-events-none"
        style={{ height: "100%", transformOrigin: "top center" }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: active ? 1 : 0 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: segIndex * 0.15 }}
      >
        <div
          className="w-[3.5px] h-full rounded-full"
          style={{
            background: LINE_COLOR,
            boxShadow: `0 0 8px ${LINE_COLOR}, 0 0 16px hsla(150,100%,50%,0.3)`,
          }}
        />
      </motion.div>
    </div>
  );
};

/* ── Traveling packet (CSS animation within connector) ──── */
const TravelingPacket = ({ duration }: { duration: number }) => {
  return (
    <motion.div
      className="absolute top-1/2 -translate-y-1/2 pointer-events-none z-10"
      initial={{ left: "0%", opacity: 0 }}
      animate={{ left: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
      exit={{ opacity: 0 }}
      transition={{
        left: { duration, ease: "easeInOut", repeat: Infinity },
        opacity: { duration, times: [0, 0.1, 0.85, 1], repeat: Infinity },
      }}
    >
      {/* Outer glow */}
      <div
        className="w-4 h-4 rounded-full -translate-x-1/2 -translate-y-1/2 absolute top-1/2 left-1/2"
        style={{
          background: LINE_COLOR,
          opacity: 0.2,
          filter: `blur(6px)`,
        }}
      />
      {/* Core dot */}
      <div
        className="w-2.5 h-2.5 rounded-full -translate-x-1/2 -translate-y-1/2 absolute top-1/2 left-1/2"
        style={{
          background: LINE_COLOR,
          boxShadow: `0 0 6px ${LINE_COLOR}`,
        }}
      />
      {/* White center */}
      <div
        className="w-1 h-1 rounded-full -translate-x-1/2 -translate-y-1/2 absolute top-1/2 left-1/2"
        style={{ background: "white", opacity: 0.9 }}
      />
    </motion.div>
  );
};

/* ── Step Node ───────────────────────────────────────────── */
const StepNode = ({
  step,
  index,
  isActive,
  onHover,
}: {
  step: Step;
  index: number;
  isActive: boolean;
  onHover: () => void;
}) => {
  return (
    <motion.div
      className="flex flex-col items-center gap-4 md:w-[200px] shrink-0"
      onMouseEnter={onHover}
      onFocus={onHover}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: "easeOut", delay: index * 0.12 }}
    >
      {/* STEP label */}
      <motion.div
        className={`text-xs font-bold tracking-[0.2em] uppercase transition-colors duration-300 ${
          isActive ? "text-[hsl(150,100%,50%)]" : "text-muted-foreground"
        }`}
        animate={isActive ? { scale: 1.05 } : { scale: 1 }}
        transition={{ duration: 0.2 }}
      >
        STEP {step.number}
      </motion.div>

      {/* Icon node */}
      <div className="relative">
        <motion.div
          className={`relative flex items-center justify-center rounded-2xl border-2 transition-colors duration-300 cursor-default ${
            isActive
              ? "bg-[hsl(150,15%,12%)] border-[hsl(150,100%,50%)]/50"
              : "bg-card border-border hover:border-muted-foreground/30"
          }`}
          style={{ width: NODE_SIZE, height: NODE_SIZE }}
          animate={
            isActive
              ? {
                  scale: [1, 1.05, 1],
                  boxShadow: [
                    "0 0 15px hsla(150,100%,40%,0.1)",
                    "0 0 30px hsla(150,100%,40%,0.25)",
                    "0 0 15px hsla(150,100%,40%,0.1)",
                  ],
                }
              : { scale: 1, boxShadow: "0 0 0px hsla(150,100%,40%,0)" }
          }
          transition={
            isActive
              ? { duration: PULSE_DUR, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.3 }
          }
        >
          <step.icon
            className={`w-8 h-8 transition-colors duration-300 ${
              isActive ? "text-[hsl(150,100%,50%)]" : "text-muted-foreground"
            }`}
          />
        </motion.div>

        {/* Checkmark badge */}
        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 25 }}
              className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-background border-2 border-[hsl(150,100%,50%)] flex items-center justify-center shadow-[0_0_12px_hsla(150,100%,50%,0.4)]"
            >
              <Check className="w-3.5 h-3.5 text-[hsl(150,100%,50%)]" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Text card */}
      <div
        className={`gradient-border-card relative p-6 rounded-xl bg-card/60 border backdrop-blur-sm text-center transition-all duration-300 w-full ${
          isActive
            ? "border-[hsla(150,100%,40%,0.25)] shadow-[0_0_24px_hsla(150,100%,40%,0.08)]"
            : "border-border"
        }`}
      >
        <h3 className="text-lg font-semibold mb-2 text-foreground">{step.title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
      </div>
    </motion.div>
  );
};

/* ── ProcessNodesRow — the main flex-based layout ────────── */
const ProcessNodesRow = () => {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  // Segment 0 = between Node 0→1, Segment 1 = between Node 1→2
  const segActive = (i: number): boolean => {
    if (activeStep === null) return false;
    if (activeStep === 0) return false;
    if (activeStep === 1) return i === 0;
    return true; // activeStep === 2
  };

  return (
    <div
      className="relative max-w-4xl mx-auto"
      onMouseLeave={() => setActiveStep(null)}
    >
      {/* Desktop: horizontal flex row — Node, Connector, Node, Connector, Node */}
      <div className="hidden md:flex items-start justify-center">
        {steps.map((step, index) => (
          <div key={index} className="contents">
            <StepNode
              step={step}
              index={index}
              isActive={activeStep === index}
              onHover={() => setActiveStep(index)}
            />
            {index < steps.length - 1 && (
              <Connector active={segActive(index)} segIndex={index} />
            )}
          </div>
        ))}
      </div>

      {/* Mobile: vertical stack — Node, Connector, Node, Connector, Node */}
      <div className="flex md:hidden flex-col items-center">
        {steps.map((step, index) => (
          <div key={index} className="contents">
            <StepNode
              step={step}
              index={index}
              isActive={activeStep === index}
              onHover={() => setActiveStep(index)}
            />
            {index < steps.length - 1 && (
              <VerticalConnector active={segActive(index)} segIndex={index} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProcessNodesRow;
