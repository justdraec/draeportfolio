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

/* ── Traveling packet along the continuous line ── */
const TravelingPacket = ({ from, to }: { from: string; to: string }) => (
  <motion.div
    className="absolute top-1/2 -translate-y-1/2 pointer-events-none z-[1]"
    initial={{ left: from, opacity: 0 }}
    animate={{ left: [from, to], opacity: [0, 1, 1, 0] }}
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

/* ── Port dot on left/right edge of icon ── */
const PortDot = ({ side, isActive }: { side: "left" | "right"; isActive: boolean }) => (
  <div
    className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 transition-all duration-300"
    style={{
      [side]: "-7px",
      backgroundColor: isActive ? LINE_COLOR : "hsl(150, 10%, 14%)",
      borderColor: isActive ? LINE_COLOR : "hsl(150, 10%, 22%)",
      boxShadow: isActive ? `0 0 8px ${LINE_COLOR}` : "none",
      zIndex: 25,
    }}
  />
);

/* ── Icon Node (z-10 + solid bg to mask the line) ── */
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

    {/* Icon box — SOLID background to mask line behind it */}
    <div className="relative">
      <motion.div
        className={`relative flex items-center justify-center rounded-2xl border-2 transition-colors duration-300 cursor-default ${
          isActive
            ? "border-[hsl(150,100%,50%)]/50"
            : "border-border hover:border-muted-foreground/30"
        }`}
        style={{
          width: NODE_SIZE,
          height: NODE_SIZE,
          /* Solid bg — masks the line passing behind */
          backgroundColor: isActive ? "hsl(150, 15%, 12%)" : "hsl(var(--card))",
        }}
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

        {/* Port dots on left/right edges */}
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
            style={{ zIndex: 30 }}
          >
            <Check className="w-3.5 h-3.5 text-[hsl(150,100%,50%)]" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  </div>
);

/* ── Text Card ── */
const TextCard = ({ step, isActive }: { step: Step; isActive: boolean }) => (
  <div
    className={`group/card gradient-border-card relative p-6 rounded-xl bg-card/60 border backdrop-blur-sm text-center transform-gpu transition-all duration-200 ease-out w-full hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_14px_35px_hsl(0,0%,0%,0.55)] focus-visible:-translate-y-1 focus-visible:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(150,70%,45%)] ${
      isActive
        ? "border-[hsla(150,100%,40%,0.25)] shadow-[0_0_24px_hsla(150,100%,40%,0.08)]"
        : "border-border"
    }`}
  >
    <h3 className="text-lg font-semibold mb-2 text-foreground group-hover/card:text-[hsl(0,0%,98%)] transition-colors duration-200">{step.title}</h3>
    <p className="text-sm text-muted-foreground leading-relaxed group-hover/card:text-[hsl(0,0%,65%)] transition-colors duration-200">{step.description}</p>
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

  // Line vertical position: STEP label (~20px) + gap (12px) + half icon
  const lineTop = 20 + 12 + NODE_SIZE / 2;

  // Glow segments: 0→50% for seg0, 50→100% for seg1
  const glowSegments = [
    { left: "0%", width: "50%" },
    { left: "50%", width: "50%" },
  ];

  // Packet travel ranges
  const packetRange = (step: number | null): { from: string; to: string } | null => {
    if (step === null) return null;
    if (step === 1) return { from: "0%", to: "50%" };
    if (step === 2) return { from: "0%", to: "100%" };
    return null;
  };

  const packet = packetRange(activeStep);

  return (
    <div
      className="relative max-w-4xl mx-auto"
      onMouseLeave={() => setActiveStep(null)}
    >
      {/* ── Desktop ── */}
      <div className="hidden md:block">
        <div className="relative">
          {/* ── Single continuous base line behind all nodes (z-0) ── */}
           <div
            className="absolute pointer-events-none"
            style={{
              top: `${lineTop}px`,
              /* Start/end at icon edges: each column is 30% wide centered,
                 first icon center ≈ 15%, last ≈ 85%, half icon ≈ 4% */
              left: "19%",
              right: "19%",
              height: "2px",
              zIndex: 0,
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
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            />

            {/* Active glow segments */}
            {glowSegments.map((seg, i) => (
              <motion.div
                key={i}
                className="absolute top-1/2 -translate-y-1/2 h-[3.5px] rounded-full pointer-events-none"
                style={{
                  left: seg.left,
                  width: seg.width,
                  background: LINE_COLOR,
                  boxShadow: `0 0 8px ${LINE_COLOR}, 0 0 16px hsla(150,100%,50%,0.3)`,
                  transformOrigin: "left center",
                }}
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{
                  scaleX: segActive(i) ? 1 : 0,
                  opacity: segActive(i) ? 1 : 0,
                }}
                transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.12 }}
              />
            ))}

            {/* Traveling packet */}
            <AnimatePresence>
              {packet && <TravelingPacket from={packet.from} to={packet.to} />}
            </AnimatePresence>
          </div>

          {/* ── Icons row (z-10, solid bg masks line) ── */}
          <div className="flex items-start justify-between relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center cursor-default"
                style={{ width: "30%" }}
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
                <div className="mt-8 w-full">
                  <TextCard step={step} isActive={nodeActive(index)} />
                </div>
              </motion.div>
            ))}
          </div>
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
