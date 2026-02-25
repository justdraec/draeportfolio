import { cn } from "@/lib/utils";

export interface RetroGridProps {
  className?: string;
  children?: React.ReactNode;
  angle?: number;
  cellSize?: number;
  opacity?: number;
  lineColor?: string;
}

export function RetroGrid({
  className,
  children,
  angle = 65,
  cellSize = 60,
  opacity = 0.5,
  lineColor = "#4b5563",
}: RetroGridProps) {
  const gridStyle = {
    "--grid-angle": `${angle}deg`,
    "--cell-size": `${cellSize}px`,
    "--grid-opacity": opacity,
    "--line-color": lineColor,
  } as React.CSSProperties;

  return (
    <div className={cn("relative overflow-hidden", className)} style={gridStyle}>
      <style>{`
        @keyframes retro-grid-scroll {
          0% { transform: translateY(-50%); }
          100% { transform: translateY(0); }
        }
      `}</style>

      {/* Perspective container */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ perspective: "300px", overflow: "hidden" }}
      >
        <div
          className="absolute inset-0"
          style={{
            transform: `rotateX(var(--grid-angle))`,
            transformOrigin: "center center",
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(to right, var(--line-color) 1px, transparent 0),
                linear-gradient(to bottom, var(--line-color) 1px, transparent 0)
              `,
              backgroundSize: `var(--cell-size) var(--cell-size)`,
              opacity: "var(--grid-opacity)",
              animation: "retro-grid-scroll 8s linear infinite",
              width: "200%",
              height: "200%",
              marginLeft: "-50%",
              marginTop: "-50%",
            }}
          />
        </div>

        {/* Horizon fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-transparent" />
      </div>

      {/* Content layer */}
      {children && <div className="relative z-10">{children}</div>}
    </div>
  );
}
