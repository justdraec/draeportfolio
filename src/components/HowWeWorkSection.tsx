import { useState, useRef, useEffect, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { MessageSquare, Wrench, CheckCircle, Check } from "lucide-react";

/* ── Tunables ─────────────────────────────────────────────── */
const LINE_COLOR = "#00ff9a";
const LINE_WIDTH = 3.5;
const IDLE_WIDTH = 1.5;
const GLOW_STD = 6;
const PORT_R = 6;
const PACKET_R = 5;
const PACKET_DUR = 1.2;
const DRAW_DUR = 0.5;
const PULSE_DUR = 1.6;
const NODE_SIZE = 72;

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

/* ── Main Component ──────────────────────────────────────── */
const HowWeWorkSection = () => {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [ports, setPorts] = useState<{ outX: number; outY: number; inX: number; inY: number }[]>([]);
  const [svgSize, setSvgSize] = useState({ w: 0, h: 0 });
  const [isMd, setIsMd] = useState(false);

  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.3 });
  const [hasDrawnIn, setHasDrawnIn] = useState(false);

  useEffect(() => {
    if (inView && !hasDrawnIn) {
      const t = setTimeout(() => setHasDrawnIn(true), 500);
      return () => clearTimeout(t);
    }
  }, [inView, hasDrawnIn]);

  const measure = useCallback(() => {
    const c = containerRef.current;
    if (!c) return;
    const cr = c.getBoundingClientRect();
    const md = window.matchMedia("(min-width: 768px)").matches;
    setIsMd(md);
    setSvgSize({ w: cr.width, h: cr.height });

    const coords = nodeRefs.current.map((node) => {
      if (!node) return { outX: 0, outY: 0, inX: 0, inY: 0 };
      const r = node.getBoundingClientRect();
      if (md) {
        const cy = r.top - cr.top + r.height / 2;
        return { outX: r.right - cr.left, outY: cy, inX: r.left - cr.left, inY: cy };
      }
      const cx = r.left - cr.left + r.width / 2;
      return { outX: cx, outY: r.bottom - cr.top, inX: cx, inY: r.top - cr.top };
    });
    setPorts(coords);
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const segPath = (i: number): string => {
    if (ports.length < 3) return "";
    const from = ports[i];
    const to = ports[i + 1];
    if (!from || !to) return "";
    if (isMd) {
      const dx = to.inX - from.outX;
      const cp = dx * 0.45;
      return `M${from.outX},${from.outY} C${from.outX + cp},${from.outY} ${to.inX - cp},${to.inY} ${to.inX},${to.inY}`;
    }
    const dy = to.inY - from.outY;
    const cp = dy * 0.45;
    return `M${from.outX},${from.outY} C${from.outX},${from.outY + cp} ${to.inX},${to.inY - cp} ${to.inX},${to.inY}`;
  };

  const fullPath = (): string => {
    const p0 = segPath(0);
    const p1 = segPath(1);
    if (!p0 || !p1) return "";
    return p0 + " " + p1.replace(/^M[\d.]+,[\d.]+\s*/, "");
  };

  // Segment 0 = Node1→Node2, Segment 1 = Node2→Node3
  const segActive = (i: number): boolean => {
    if (activeStep === null) return false;
    // Step 0 hovered: light seg 0 (flow toward step 0's output)
    // Step 1 hovered: light seg 0 (flow arrives at step 1)
    // Step 2 hovered: light seg 0 + seg 1 (flow arrives at step 2)
    if (activeStep === 0) return i === 0;
    if (activeStep === 1) return i === 0;
    return true; // activeStep === 2
  };

  const isPortLit = (i: number): boolean => {
    if (activeStep === null) return false;
    if (activeStep === 0) return i <= 1;
    if (activeStep === 1) return i <= 1;
    return true;
  };

  const showPacket = activeStep !== null;
  const packetPathD = activeStep === 2 ? fullPath() : segPath(0);

  return (
    <section id="process" className="py-24 relative overflow-hidden" ref={sectionRef}>
      <div className="absolute inset-0 bg-background" />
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

        {/* Node row + connector */}
        <div
          ref={containerRef}
          className="relative max-w-4xl mx-auto"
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
                <filter id="hww-glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation={GLOW_STD} result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="hww-glow-wide" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation={14} result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {[0, 1].map((segIdx) => {
                const d = segPath(segIdx);
                if (!d) return null;
                const active = segActive(segIdx);
                return (
                  <g key={segIdx}>
                    <path d={d} fill="none" stroke="hsl(150 20% 18%)" strokeWidth={IDLE_WIDTH} strokeLinecap="round" opacity={0.5} />
                    <motion.path
                      d={d} fill="none" stroke={LINE_COLOR} strokeWidth={LINE_WIDTH + 6} strokeLinecap="round"
                      filter="url(#hww-glow-wide)"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={active ? { pathLength: 1, opacity: 0.3 } : { pathLength: 0, opacity: 0 }}
                      transition={{ pathLength: { duration: DRAW_DUR, ease: "easeOut", delay: segIdx * 0.15 }, opacity: { duration: 0.2 } }}
                    />
                    <motion.path
                      d={d} fill="none" stroke={LINE_COLOR} strokeWidth={LINE_WIDTH} strokeLinecap="round"
                      filter="url(#hww-glow)"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={active ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                      transition={{ pathLength: { duration: DRAW_DUR, ease: "easeOut", delay: segIdx * 0.15 }, opacity: { duration: 0.15 } }}
                    />
                  </g>
                );
              })}

              {/* Ports */}
              {ports.map((port, i) => {
                const lit = isPortLit(i);
                const showOut = i < 2;
                const showIn = i > 0;
                return (
                  <g key={`port-${i}`}>
                    {showOut && (
                      <motion.circle
                        cx={port.outX} cy={port.outY} r={PORT_R}
                        fill={lit ? LINE_COLOR : "hsl(150 10% 14%)"}
                        stroke={lit ? LINE_COLOR : "hsl(150 10% 22%)"}
                        strokeWidth={2}
                        filter={lit ? "url(#hww-glow)" : undefined}
                        animate={{ opacity: lit ? 1 : 0.35 }}
                        transition={{ duration: 0.25 }}
                      />
                    )}
                    {showIn && (
                      <motion.circle
                        cx={port.inX} cy={port.inY} r={PORT_R}
                        fill={lit ? LINE_COLOR : "hsl(150 10% 14%)"}
                        stroke={lit ? LINE_COLOR : "hsl(150 10% 22%)"}
                        strokeWidth={2}
                        filter={lit ? "url(#hww-glow)" : undefined}
                        animate={{ opacity: lit ? 1 : 0.35 }}
                        transition={{ duration: 0.25 }}
                      />
                    )}
                  </g>
                );
              })}

              {/* Traveling packet */}
              {showPacket && packetPathD && (
                <DataPacket path={packetPathD} color={LINE_COLOR} radius={PACKET_R} duration={PACKET_DUR * 1.8} active={showPacket} />
              )}
            </svg>
          )}

          {/* Step columns */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
            className="grid md:grid-cols-3 gap-8 md:gap-12 relative z-10"
          >
            {steps.map((step, index) => {
              const isActive = activeStep === index;

              return (
                <motion.div
                  key={index}
                  variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } } }}
                  className="flex flex-col items-center gap-4"
                  onMouseEnter={() => setActiveStep(index)}
                  onFocus={() => setActiveStep(index)}
                >
                  {/* STEP label */}
                  <motion.div
                    className={`text-xs font-bold tracking-[0.2em] uppercase transition-colors duration-300 flex items-center gap-2 ${
                      isActive ? "text-[#00ff9a]" : "text-muted-foreground"
                    }`}
                    animate={isActive ? { scale: 1.05 } : { scale: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    STEP {step.number}
                  </motion.div>

                  {/* Icon node */}
                  <div className="relative">
                    <motion.div
                      ref={(el) => { nodeRefs.current[index] = el as HTMLDivElement | null; }}
                      className={`relative flex items-center justify-center rounded-2xl border-2 transition-colors duration-300 cursor-default ${
                        isActive
                          ? "bg-[hsl(150,15%,12%)] border-[#00ff9a]/50"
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
                          isActive ? "text-[#00ff9a]" : "text-muted-foreground"
                        }`}
                      />
                    </motion.div>

                    {/* Checkmark badge — shown on the HOVERED node only */}
                    {isActive && (
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 500, damping: 25 }}
                        className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-background border-2 border-[#00ff9a] flex items-center justify-center shadow-[0_0_12px_hsla(150,100%,50%,0.4)]"
                      >
                        <Check className="w-3.5 h-3.5 text-[#00ff9a]" />
                      </motion.div>
                    )}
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
            })}
          </motion.div>
        </div>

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

/* ── Traveling data packet ────────────────────────────────── */
const DataPacket = ({
  path,
  color,
  radius,
  duration,
  active,
}: {
  path: string;
  color: string;
  radius: number;
  duration: number;
  active: boolean;
}) => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);
  const startRef = useRef(0);

  useEffect(() => {
    if (!active || !path) {
      cancelAnimationFrame(rafRef.current);
      return;
    }

    const svgNS = "http://www.w3.org/2000/svg";
    const tmp = document.createElementNS(svgNS, "path");
    tmp.setAttribute("d", path);
    const len = tmp.getTotalLength();
    if (len === 0) return;

    startRef.current = performance.now();

    const tick = (now: number) => {
      const t = ((now - startRef.current) / 1000 % duration) / duration;
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const pt = tmp.getPointAtLength(eased * len);
      setPos({ x: pt.x, y: pt.y });
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [active, path, duration]);

  if (!active || !path) return null;

  return (
    <g>
      <circle cx={pos.x} cy={pos.y} r={radius + 4} fill={color} opacity={0.2} filter="url(#hww-glow-wide)" />
      <circle cx={pos.x} cy={pos.y} r={radius} fill={color} filter="url(#hww-glow)" />
      <circle cx={pos.x} cy={pos.y} r={radius * 0.4} fill="white" opacity={0.9} />
    </g>
  );
};

export default HowWeWorkSection;
