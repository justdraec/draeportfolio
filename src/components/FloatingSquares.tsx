const squares = [
  { top: "12%", left: "3%", rotate: -15, type: "solid" as const },
  { top: "35%", left: "5%", rotate: 22, type: "outline" as const },
  { top: "58%", right: "4%", rotate: -8, type: "dark" as const },
  { top: "75%", left: "7%", rotate: 30, type: "solid" as const },
  { top: "22%", right: "6%", rotate: 12, type: "outline" as const },
  { top: "88%", left: "4%", rotate: -20, type: "dark" as const },
  { top: "48%", right: "3%", rotate: 18, type: "solid" as const },
];

const FloatingSquares = () => (
  <>
    {squares.map((sq, i) => (
      <div
        key={i}
        className="floating-square hidden lg:block"
        style={{
          top: sq.top,
          left: sq.left,
          right: sq.right,
          transform: `rotate(${sq.rotate}deg)`,
          ...(sq.type === "solid"
            ? { background: "hsl(var(--primary))", opacity: 0.45 }
            : sq.type === "outline"
              ? { border: "2px solid hsl(var(--primary))", opacity: 0.5 }
              : { background: "hsl(var(--foreground))", opacity: 0.1 }),
        }}
      />
    ))}
  </>
);

export default FloatingSquares;
