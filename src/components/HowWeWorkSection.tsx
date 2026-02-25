import { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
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

/* ── Tunables ─────────────────────────────────────────────
 * LINE_COLOR        — stroke color of the connector
 * LINE_WIDTH        — stroke width (px)
 * GLOW_BLUR         — glow radius when active
 * GLOW_COLOR        — glow color
 * ANIM_DURATION     — seconds for stroke to draw in
 * PORT_RADIUS       — radius of the circular "port" dots
 * ──────────────────────────────────────────────────────── */
const LINE_COLOR = "#00ff9a";
const LINE_WIDTH = 2.5;
const GLOW_BLUR = 8;
const GLOW_COLOR = "rgba(0,255,154,0.55)";
const ANIM_DURATION = 0.45; // seconds
const PORT_RADIUS = 5;

const HowWeWorkSection = () => {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [ports, setPorts] = useState<{ x: number; y: number }[]>([]);
  const sectionInViewRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionInViewRef, { once: true, amount: 0.3 });
  const [hasAnimatedIn, setHasAnimatedIn] = useState(false);

  // When section scrolls into view, auto-draw all connectors after a short delay
  useEffect(() => {
    if (inView && !hasAnimatedIn) {
      const timer = setTimeout(() => setHasAnimatedIn(true), 400);
      return () => clearTimeout(timer);
    }
  }, [inView, hasAnimatedIn]);
  const [svgSize, setSvgSize] = useState({ w: 0, h: 0 });
  const [isMd, setIsMd] = useState(false);

  // Measure card positions to compute port coordinates
  useEffect(() => {
    const measure = () => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const md = window.matchMedia("(min-width: 768px)").matches;
      setIsMd(md);
      setSvgSize({ w: rect.width, h: rect.height });

      const newPorts = cardRefs.current.map((card) => {
        if (!card) return { x: 0, y: 0 };
        const cr = card.getBoundingClientRect();
        if (md) {
          // Horizontal: port on right edge, vertically centered
          return {
            x: cr.right - rect.left,
            y: cr.top - rect.top + cr.height / 2,
          };
        }
        // Vertical: port on bottom edge, horizontally centered
        return {
          x: cr.left - rect.left + cr.width / 2,
          y: cr.bottom - rect.top,
        };
      });
      setPorts(newPorts);
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Build the SVG path between ports (smooth bezier curves)
  const buildPath = (segmentIndex: number): string => {
    if (ports.length < 3) return "";
    // segmentIndex 0 = port0→port1, segmentIndex 1 = port1→port2
    const from = ports[segmentIndex];
    const to = ports[segmentIndex + 1];
    if (!from || !to) return "";

    if (isMd) {
      // Horizontal connector with a gentle bezier
      // Start from right edge of "from" card, end at left edge of "to" card
      const toCard = cardRefs.current[segmentIndex + 1];
      const container = containerRef.current;
      if (!toCard || !container) return "";
      const containerRect = container.getBoundingClientRect();
      const toRect = toCard.getBoundingClientRect();
      const endX = toRect.left - containerRect.left;
      const endY = to.y;
      const startX = from.x;
      const startY = from.y;
      const cpOffset = (endX - startX) * 0.4;
      return `M ${startX} ${startY} C ${startX + cpOffset} ${startY}, ${endX - cpOffset} ${endY}, ${endX} ${endY}`;
    }

    // Vertical connector
    const fromCard = cardRefs.current[segmentIndex];
    const toCard = cardRefs.current[segmentIndex + 1];
    const container = containerRef.current;
    if (!fromCard || !toCard || !container) return "";
    const containerRect = container.getBoundingClientRect();
    const toRect = toCard.getBoundingClientRect();
    const startX = from.x;
    const startY = from.y;
    const endX = to.x;
    const endY = toRect.top - containerRect.top;
    const cpOffset = (endY - startY) * 0.4;
    return `M ${startX} ${startY} C ${startX} ${startY + cpOffset}, ${endX} ${endY - cpOffset}, ${endX} ${endY}`;
  };

  // Which segments are active based on hovered step (cumulative)
  const isSegmentActive = (segIdx: number) => {
    if (activeStep === null) return false;
    // Step 0 hover → segment 0 active
    // Step 1 hover → segments 0,1 active
    // Step 2 hover → segments 0,1 active (all)
    return segIdx <= (activeStep > 0 ? activeStep - 1 : 0) && activeStep > 0
      ? true
      : activeStep === 0 && segIdx === 0;
  };

  // Segments are active if hovered OR if the section has animated into view
  const getActiveSegments = (): boolean[] => {
    // If user is hovering, use hover logic
    if (activeStep !== null) {
      if (activeStep === 0) return [false, false];
      if (activeStep === 1) return [true, false];
      return [true, true];
    }
    // Otherwise, if scrolled into view, light up everything
    if (hasAnimatedIn) return [true, true];
    return [false, false];
  };

  // Ports are lit if hovered OR if scrolled into view
  const isPortLit = (i: number) => {
    if (activeStep !== null) return i <= activeStep && (activeStep > 0 || i === 0);
    return hasAnimatedIn;
  };

  const activeSegments = getActiveSegments();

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

        {/* Cards + SVG connector container */}
        <div
          ref={(el) => { containerRef.current = el; sectionInViewRef.current = el; }}
          className="relative max-w-5xl mx-auto"
          onMouseLeave={() => setActiveStep(null)}
        >
          {/* SVG connector layer */}
          {ports.length === 3 && svgSize.w > 0 && (
            <svg
              className="absolute inset-0 pointer-events-none z-0"
              width={svgSize.w}
              height={svgSize.h}
              style={{ overflow: "visible" }}
            >
              <defs>
                <filter id="glow-green">
                  <feGaussianBlur stdDeviation={GLOW_BLUR} result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Two segments */}
              {[0, 1].map((segIdx) => {
                const d = buildPath(segIdx);
                if (!d) return null;
                const active = activeSegments[segIdx];
                return (
                  <g key={segIdx}>
                    {/* Faint base line (always visible) */}
                    <path
                      d={d}
                      fill="none"
                      stroke="hsl(270,20%,20%)"
                      strokeWidth={1.5}
                      strokeLinecap="round"
                      style={{ opacity: 0.3 }}
                    />
                    {/* Active animated line */}
                    <motion.path
                      d={d}
                      fill="none"
                      stroke={LINE_COLOR}
                      strokeWidth={LINE_WIDTH}
                      strokeLinecap="round"
                      filter="url(#glow-green)"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={
                        active
                          ? { pathLength: 1, opacity: 1 }
                          : { pathLength: 0, opacity: 0 }
                      }
                      transition={{
                        pathLength: { duration: ANIM_DURATION, ease: "easeOut", delay: segIdx * 0.12 },
                        opacity: { duration: 0.15 },
                      }}
                    />
                  </g>
                );
              })}

              {/* Port dots on each card edge */}
              {ports.map((port, i) => {
                const lit = isPortLit(i);
                // Adjust port position: for the middle/end ports, use the left/top edge
                let px = port.x;
                let py = port.y;
                if (isMd && i > 0) {
                  const card = cardRefs.current[i];
                  const container = containerRef.current;
                  if (card && container) {
                    const cr = card.getBoundingClientRect();
                    const containerRect = container.getBoundingClientRect();
                    px = cr.left - containerRect.left;
                  }
                }
                if (!isMd && i > 0) {
                  const card = cardRefs.current[i];
                  const container = containerRef.current;
                  if (card && container) {
                    const cr = card.getBoundingClientRect();
                    const containerRect = container.getBoundingClientRect();
                    py = cr.top - containerRect.top;
                  }
                }
                return (
                  <motion.circle
                    key={i}
                    cx={px}
                    cy={py}
                    r={PORT_RADIUS}
                    fill={lit ? LINE_COLOR : "hsl(270,20%,20%)"}
                    stroke={lit ? LINE_COLOR : "hsl(270,20%,25%)"}
                    strokeWidth={1.5}
                    filter={lit ? "url(#glow-green)" : undefined}
                    animate={{
                      fill: lit ? LINE_COLOR : "hsl(270,20%,20%)",
                      opacity: lit ? 1 : 0.4,
                    }}
                    transition={{ duration: 0.2 }}
                  />
                );
              })}
            </svg>
          )}

          {/* Step cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
            className="grid md:grid-cols-3 gap-8 relative z-10"
          >
            {steps.map((step, index) => (
              <motion.div
                key={index}
                ref={(el) => { cardRefs.current[index] = el; }}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
                }}
                onMouseEnter={() => setActiveStep(index)}
                onFocus={() => setActiveStep(index)}
                className={`gradient-border-card green-glow-hover relative p-8 rounded-2xl bg-card/50 border transition-all duration-300 backdrop-blur-sm text-center cursor-default ${
                  activeStep === index
                    ? "border-[hsl(150,100%,40%,0.3)] shadow-[0_0_24px_hsl(150,100%,40%,0.1)]"
                    : "border-border hover:border-transparent"
                }`}
              >
                <div className="text-xs font-bold text-[hsl(270,30%,55%)] tracking-widest mb-4">
                  STEP {step.number}
                </div>
                <div className={`flex items-center justify-center w-14 h-14 mx-auto mb-5 rounded-xl transition-colors duration-300 ${
                  activeStep === index
                    ? "bg-[hsl(150,60%,15%)] text-[hsl(150,100%,60%)]"
                    : "bg-accent text-[hsl(270,40%,70%)]"
                }`}>
                  <step.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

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
