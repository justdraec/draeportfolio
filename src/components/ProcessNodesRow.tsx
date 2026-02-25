import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Wrench, CheckCircle, Check, type LucideIcon } from "lucide-react";

/* ── Tunables ─────────────────────────────────────────────── */
const LINE_COLOR = "hsl(150, 100%, 50%)";
const NODE_SIZE = 72;
const PULSE_DUR = 1.6;
const PACKET_DUR = 2.5;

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

/* ── Traveling packet scoped to a single connector div ── */
const TravelingPacket = () => (
  <motion.div
    className="absolute top-1/2 -translate-y-1/2 pointer-events-none z-10"
    initial={{ left: "0%", opacity: 0 }}
    animate={{ left: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
    exit={{ opacity: 0 }}
    transition={{
      left: { duration: PACKET_DUR, ease: "easeInOut", repeat: Infinity },
      opacity: { duration: PACKET_DUR, times: [0, 0.08, 0.88, 1], repeat: Infinity },
    }}
  >
    <div
      className="w-4 h-4 rounded-full -translate-x-1/2 -translate-y-1/2 absolute top-1/2 left-1/2"
      style={{ background: LINE_COLOR, opacity: 0.2, filter: "blur(6px)" }}
    />
    <div
      className="w-2.5 h-2.5 rounded-full -translate-x-1/2 -translate-y-1/2 absolute top-1/2 left-1/2"
      style={{ background: LINE_COLOR, boxShadow: `0 0 6px ${LINE_COLOR}` }}
    />
    <div
      className="w-1 h-1 rounded-full -translate-x-1/2 -translate-y-1/2 absolute top-1/2 left-1/2"
      style={{ background: "white", opacity: 0.9 }}
    />
  </motion.div>
);

/* ── Port circle (left or right side of icon) ── */
const PortDot = ({
  side,
  isActive,
}: {
  side: "left" | "right";
  isActive: boolean;
}) => (
  <div
    className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 transition-all duration-300"
    style={{
      [side]: "-7px",
      backgroundColor: isActive ? LINE_COLOR : "hsl(150, 10%, 14%)",
      borderColor: isActive ? LINE_COLOR : "hsl(150, 10%, 22%)",
      boxShadow: isActive ? `0 0 8px ${LINE_COLOR}` : "none",
      zIndex: 20,
    }}
  />
);

/* ── Icon Node ── */
const IconNode = ({
  step,
  isActive,
  isFirst,
  isLast,
}: {
  step: Step;
  isActive: boolean;
  isFirst?: boolean;
  isLast?: boolean;
}) => (
  <div className="flex flex-col items-center gap-3 shrink-0 relative z-10">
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

    {/* Icon box */}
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

        {/* Port dots on edges — only on sides that connect */}
        {!isFirst && <PortDot side="left" isActive={isActive} />}
        {!isLast && <PortDot side="right" isActive={isActive} />}
      </motion.div>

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
  </div>
);

/* ── Connector line (placed between two icon nodes via flex) ── */
const Connector = ({
  active,
  segIndex,
}: {
  active: boolean;
  segIndex: number;
}) => (
  <div
    className="flex-1 flex items-center self-stretch relative pointer-events-none"
    style={{
      /* Align vertically with the icon center: label(~20px) + gap(12px) + half node */
      marginTop: `${20 + 12 + NODE_SIZE / 2 - 1}px`,
      height: "2px",
    }}
  >
    {/* Idle dashed line */}
    <motion.div
      className="absolute inset-0 rounded-full"
      style={{
        backgroundImage: `repeating-linear-gradient(90deg, hsla(150,100%,50%,0.18) 0px, hsla(150,100%,50%,0.18) 6px, transparent 6px, transparent 12px)`,
        transformOrigin: "left center",
      }}
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 + segIndex * 0.15 }}
    />

    {/* Active glow line */}
    <motion.div
      className="absolute inset-0 h-[3.5px] -top-[0.75px] rounded-full"
      style={{
        background: LINE_COLOR,
        boxShadow: `0 0 8px ${LINE_COLOR}, 0 0 16px hsla(150,100%,50%,0.3)`,
        transformOrigin: "left center",
      }}
      initial={{ scaleX: 0, opacity: 0 }}
      animate={{
        scaleX: active ? 1 : 0,
        opacity: active ? 1 : 0,
      }}
      transition={{ duration: 0.5, ease: "easeOut", delay: segIndex * 0.12 }}
    />

    {/* Traveling packet — only on the active segment */}
    <AnimatePresence>
      {active && <TravelingPacket />}
    </AnimatePresence>
  </div>
);

/* ── Text Card ── */
const TextCard = ({ step, isActive }: { step: Step; isActive: boolean }) => (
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
);

/* ── Mobile vertical connector ── */
const VerticalConnector = ({ active, segIndex }: { active: boolean; segIndex: number }) => (
  <div className="flex justify-center relative h-10">
    <div
      className="w-[2px] h-full rounded-full"
      style={{
        backgroundImage: `repeating-linear-gradient(180deg, hsla(150,100%,50%,0.15) 0px, hsla(150,100%,50%,0.15) 6px, transparent 6px, transparent 10px)`,
      }}
    />
    <motion.div
      className="absolute inset-x-0 top-0 flex justify-center pointer-events-none h-full"
      style={{ transformOrigin: "top center" }}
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

/* ── Mobile step ── */
const MobileStepNode = ({
  step,
  index,
  isActive,
  onHover,
}: {
  step: Step;
  index: number;
  isActive: boolean;
  onHover: () => void;
}) => (
  <motion.div
    className="flex flex-col items-center gap-4 w-full"
    onMouseEnter={onHover}
    onFocus={onHover}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.45, ease: "easeOut", delay: index * 0.12 }}
  >
    <IconNode step={step} isActive={isActive} isFirst={index === 0} isLast={index === steps.length - 1} />
    <TextCard step={step} isActive={isActive} />
  </motion.div>
);

/* ── ProcessNodesRow ─────────────────────────────────────── */
const ProcessNodesRow = () => {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const segActive = (i: number): boolean => {
    if (activeStep === null) return false;
    return activeStep > i;
  };

  const nodeActive = (i: number): boolean => {
    if (activeStep === null) return false;
    return i <= activeStep;
  };

  return (
    <div
      className="relative max-w-4xl mx-auto"
      onMouseLeave={() => setActiveStep(null)}
    >
      {/* ── Desktop: flex row with nodes and connectors as siblings ── */}
      <div className="hidden md:block">
        {/* Top row: icons + connectors (flex, items-start so cards can hang below) */}
        <div className="flex items-start">
          {steps.map((step, index) => (
            <div key={index} className="contents">
              {/* Node column */}
              <motion.div
                className="flex flex-col items-center cursor-default shrink-0"
                style={{ width: `${NODE_SIZE + 14}px` }} /* icon + port overhang */
                onMouseEnter={() => setActiveStep(index)}
                onFocus={() => setActiveStep(index)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: "easeOut", delay: index * 0.12 }}
              >
                <IconNode
                  step={step}
                  isActive={nodeActive(index)}
                  isFirst={index === 0}
                  isLast={index === steps.length - 1}
                />
              </motion.div>

              {/* Connector between nodes */}
              {index < steps.length - 1 && (
                <Connector active={segActive(index)} segIndex={index} />
              )}
            </div>
          ))}
        </div>

        {/* Cards row below, aligned with icons */}
        <div className="flex items-start mt-8 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="flex-1"
              onMouseEnter={() => setActiveStep(index)}
              onFocus={() => setActiveStep(index)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: "easeOut", delay: 0.1 + index * 0.12 }}
            >
              <TextCard step={step} isActive={nodeActive(index)} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Mobile: vertical stack ── */}
      <div className="flex md:hidden flex-col items-center">
        {steps.map((step, index) => (
          <div key={index} className="contents">
            <MobileStepNode
              step={step}
              index={index}
              isActive={nodeActive(index)}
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
