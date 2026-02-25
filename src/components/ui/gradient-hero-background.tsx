import { memo } from "react";

const blobs = [
  { color: "hsl(160 70% 40%)", size: "40%", x: "10%", y: "5%",   anim: "blob-drift-1" },
  { color: "hsl(270 65% 50%)", size: "45%", x: "55%", y: "-10%", anim: "blob-drift-2" },
  { color: "hsl(210 70% 45%)", size: "38%", x: "30%", y: "40%",  anim: "blob-drift-3" },
  { color: "hsl(25 80% 45%)",  size: "35%", x: "65%", y: "50%",  anim: "blob-drift-4" },
  { color: "hsl(330 60% 48%)", size: "42%", x: "-5%", y: "55%",  anim: "blob-drift-5" },
];

const GradientHeroBackground = memo(() => (
  <div className="absolute inset-0 overflow-hidden">
    {/* Dark base */}
    <div className="absolute inset-0 bg-[hsl(270,20%,6%)]" />

    {/* Blobs */}
    {blobs.map((b, i) => (
      <div
        key={i}
        className={`absolute rounded-full will-change-transform animate-${b.anim}`}
        style={{
          width: b.size,
          aspectRatio: "1.4",
          left: b.x,
          top: b.y,
          background: `radial-gradient(circle, ${b.color} 0%, transparent 70%)`,
          filter: "blur(90px)",
          opacity: 0.45,
          animation: `${b.anim} ${14 + i * 4}s ease-in-out infinite`,
        }}
      />
    ))}

    {/* Noise texture */}
    <div
      className="absolute inset-0 opacity-[0.04] pointer-events-none"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        backgroundSize: "128px 128px",
      }}
    />

    {/* Vignette */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background:
          "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 40%, hsl(270 20% 6% / 0.85) 100%)",
      }}
    />
  </div>
));

GradientHeroBackground.displayName = "GradientHeroBackground";
export default GradientHeroBackground;
