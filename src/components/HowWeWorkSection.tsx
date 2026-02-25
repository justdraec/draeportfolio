import { useState, useRef, useEffect, useCallback } from "react";
import { motion, useInView, useAnimationControls } from "framer-motion";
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

/* ── Tunables ─────────────────────────────────────────────────
 * LINE_COLOR    — neon green connector color
 * LINE_WIDTH    — thickness of the active connector (px)
 * IDLE_WIDTH    — thickness of the faint base line
 * GLOW_STD      — Gaussian blur radius for glow filter
 * PORT_R        — radius of connector port circles
 * PACKET_R      — radius of the traveling "data packet" circle
 * PACKET_DUR    — seconds for the packet to travel one segment
 * DRAW_DUR      — seconds for the line to draw in on scroll
 * ─────────────────────────────────────────────────────────── */
const LINE_COLOR = "#00ff9a";
const LINE_WIDTH = 3.5;
const IDLE_WIDTH = 1.5;
const GLOW_STD = 6;
const PORT_R = 6;
const PACKET_R = 5;
const PACKET_DUR = 1.0;
const DRAW_DUR = 0.5;

/* ── Helpers ────────────────────────────────────────────── */

interface PortCoord {
  outX: number; outY: number; // right/bottom edge of card
  inX: number; inY: number;   // left/top edge of card
}

const HowWeWorkSection = () => {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [portCoords, setPortCoords] = useState<PortCoord[]>([]);
  const [svgSize, setSvgSize] = useState({ w: 0, h: 0 });
  const [isMd, setIsMd] = useState(false);

  // Scroll-into-view trigger
  const inViewRef = useRef<HTMLDivElement>(null);
  const inView = useInView(inViewRef, { once: true, amount: 0.3 });
  const [hasDrawnIn, setHasDrawnIn] = useState(false);

  useEffect(() => {
    if (inView && !hasDrawnIn) {
      const t = setTimeout(() => setHasDrawnIn(true), 500);
      return () => clearTimeout(t);
    }
  }, [inView, hasDrawnIn]);

  // Measure card edges to compute port positions
  const measure = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const cr = container.getBoundingClientRect();
    const md = window.matchMedia("(min-width: 768px)").matches;
    setIsMd(md);
    setSvgSize({ w: cr.width, h: cr.height });

    const coords: PortCoord[] = cardRefs.current.map((card) => {
      if (!card) return { outX: 0, outY: 0, inX: 0, inY: 0 };
      const r = card.getBoundingClientRect();
      if (md) {
        const cy = r.top - cr.top + r.height / 2;
        return {
          outX: r.right - cr.left,
          outY: cy,
          inX: r.left - cr.left,
          inY: cy,
        };
      }
      const cx = r.left - cr.left + r.width / 2;
      return {
        outX: cx,
        outY: r.bottom - cr.top,
        inX: cx,
        inY: r.top - cr.top,
      };
    });
    setPortCoords(coords);
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  // Build bezier path for a segment (from card[i] output → card[i+1] input)
  const segmentPath = (i: number): string => {
    if (portCoords.length < 3) return "";
    const from = portCoords[i];
    const to = portCoords[i + 1];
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

  // Full connected path (both segments joined)
  const fullPath = (): string => {
    if (portCoords.length < 3) return "";
    const p0 = segmentPath(0);
    const p1 = segmentPath(1);
    if (!p0 || !p1) return "";
    // Remove the "M" from second segment to make a continuous path
    return p0 + " " + p1.replace(/^M[\d.]+,[\d.]+\s*/, "");
  };

  // Which segments to highlight
  const segActive = (i: number): boolean => {
    if (activeStep !== null) {
      if (activeStep === 0) return i === 0;
      if (activeStep === 1) return i <= 1;
      return true;
    }
    return hasDrawnIn;
  };

  const isPortLit = (i: number): boolean => {
    if (activeStep !== null) {
      if (activeStep === 0) return i <= 1;
      if (activeStep === 1) return true;
      return true;
    }
    return hasDrawnIn;
  };

  // Should we show the traveling packet?
  const showPacket = activeStep !== null || hasDrawnIn;
  // Which path does the packet follow?
  const packetPath = (): string => {
    if (activeStep === 0) return segmentPath(0);
    return fullPath();
  };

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

        {/* Cards + SVG connector */}
        <div
          ref={(el) => {
            containerRef.current = el;
            inViewRef.current = el;
          }}
          className="relative max-w-5xl mx-auto"
          onMouseLeave={() => setActiveStep(null)}
        >
          {/* SVG connector layer */}
          {portCoords.length === 3 && svgSize.w > 0 && (
            <svg
              className="absolute inset-0 pointer-events-none z-0"
              width={svgSize.w}
              height={svgSize.h}
              style={{ overflow: "visible" }}
            >
              <defs>
                {/* Glow filter */}
                <filter id="n8n-glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation={GLOW_STD} result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                {/* Wider soft glow for the base glow layer */}
                <filter id="n8n-glow-wide" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation={14} result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                {/* Arrow marker */}
                <marker
                  id="arrow-green"
                  viewBox="0 0 10 8"
                  refX="10"
                  refY="4"
                  markerWidth="8"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M0,0 L10,4 L0,8 Z" fill={LINE_COLOR} />
                </marker>
              </defs>

              {/* ── Segment lines ── */}
              {[0, 1].map((segIdx) => {
                const d = segmentPath(segIdx);
                if (!d) return null;
                const active = segActive(segIdx);
                return (
                  <g key={segIdx}>
                    {/* Faint idle base line */}
                    <path
                      d={d}
                      fill="none"
                      stroke="hsl(150,20%,18%)"
                      strokeWidth={IDLE_WIDTH}
                      strokeLinecap="round"
                      opacity={0.5}
                    />
                    {/* Soft wide glow behind */}
                    <motion.path
                      d={d}
                      fill="none"
                      stroke={LINE_COLOR}
                      strokeWidth={LINE_WIDTH + 6}
                      strokeLinecap="round"
                      filter="url(#n8n-glow-wide)"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={
                        active
                          ? { pathLength: 1, opacity: 0.3 }
                          : { pathLength: 0, opacity: 0 }
                      }
                      transition={{
                        pathLength: { duration: DRAW_DUR, ease: "easeOut", delay: segIdx * 0.15 },
                        opacity: { duration: 0.2 },
                      }}
                    />
                    {/* Main bright line */}
                    <motion.path
                      d={d}
                      fill="none"
                      stroke={LINE_COLOR}
                      strokeWidth={LINE_WIDTH}
                      strokeLinecap="round"
                      filter="url(#n8n-glow)"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={
                        active
                          ? { pathLength: 1, opacity: 1 }
                          : { pathLength: 0, opacity: 0 }
                      }
                      transition={{
                        pathLength: { duration: DRAW_DUR, ease: "easeOut", delay: segIdx * 0.15 },
                        opacity: { duration: 0.15 },
                      }}
                    />
                  </g>
                );
              })}

              {/* ── Port circles ── */}
              {portCoords.map((port, i) => {
                const lit = isPortLit(i);
                // Output port for card i, input port for card i (show both edges)
                const showOut = i < 2; // cards 0 and 1 have output ports
                const showIn = i > 0;  // cards 1 and 2 have input ports
                return (
                  <g key={`port-${i}`}>
                    {showOut && (
                      <motion.circle
                        cx={port.outX}
                        cy={port.outY}
                        r={PORT_R}
                        fill={lit ? LINE_COLOR : "hsl(150,10%,14%)"}
                        stroke={lit ? LINE_COLOR : "hsl(150,10%,22%)"}
                        strokeWidth={2}
                        filter={lit ? "url(#n8n-glow)" : undefined}
                        animate={{ opacity: lit ? 1 : 0.35 }}
                        transition={{ duration: 0.25 }}
                      />
                    )}
                    {showIn && (
                      <motion.circle
                        cx={port.inX}
                        cy={port.inY}
                        r={PORT_R}
                        fill={lit ? LINE_COLOR : "hsl(150,10%,14%)"}
                        stroke={lit ? LINE_COLOR : "hsl(150,10%,22%)"}
                        strokeWidth={2}
                        filter={lit ? "url(#n8n-glow)" : undefined}
                        animate={{ opacity: lit ? 1 : 0.35 }}
                        transition={{ duration: 0.25 }}
                      />
                    )}
                  </g>
                );
              })}

              {/* ── Traveling data packet ── */}
              {showPacket && (
                <DataPacket
                  path={packetPath()}
                  color={LINE_COLOR}
                  radius={PACKET_R}
                  duration={activeStep === 0 ? PACKET_DUR : PACKET_DUR * 1.8}
                  active={showPacket}
                />
              )}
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
                    ? "border-[hsl(150,100%,40%,0.35)] shadow-[0_0_30px_hsl(150,100%,40%,0.12)]"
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

/* ── Traveling "data packet" component ───────────────────
 * A small glowing circle that moves along the SVG path
 * in a continuous loop, like data flowing through n8n nodes.
 * ─────────────────────────────────────────────────────── */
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
  const controls = useAnimationControls();
  const pathRef = useRef<SVGPathElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);
  const progressRef = useRef(0);
  const startTimeRef = useRef(0);

  useEffect(() => {
    if (!active || !path) {
      cancelAnimationFrame(rafRef.current);
      return;
    }

    // Create a temporary path element to measure
    const svgNS = "http://www.w3.org/2000/svg";
    const tempPath = document.createElementNS(svgNS, "path");
    tempPath.setAttribute("d", path);

    const totalLength = tempPath.getTotalLength();
    if (totalLength === 0) return;

    startTimeRef.current = performance.now();

    const animate = (now: number) => {
      const elapsed = (now - startTimeRef.current) / 1000;
      const t = (elapsed % duration) / duration; // 0→1 repeating
      // Ease in-out for smooth feel
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const point = tempPath.getPointAtLength(eased * totalLength);
      setPos({ x: point.x, y: point.y });
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [active, path, duration]);

  if (!active || !path) return null;

  return (
    <g>
      {/* Outer glow */}
      <circle
        cx={pos.x}
        cy={pos.y}
        r={radius + 4}
        fill={color}
        opacity={0.2}
        filter="url(#n8n-glow-wide)"
      />
      {/* Main packet */}
      <circle
        cx={pos.x}
        cy={pos.y}
        r={radius}
        fill={color}
        filter="url(#n8n-glow)"
      />
      {/* Bright core */}
      <circle
        cx={pos.x}
        cy={pos.y}
        r={radius * 0.4}
        fill="white"
        opacity={0.9}
      />
    </g>
  );
};

export default HowWeWorkSection;
