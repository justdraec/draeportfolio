/* Sparkle star decorations scattered across the page */
const sparkles = [
  { top: "15%", left: "8%", size: 20, delay: 0 },
  { top: "45%", right: "6%", size: 16, delay: 0.5 },
  { top: "70%", left: "5%", size: 14, delay: 1 },
  { top: "85%", right: "8%", size: 18, delay: 1.5 },
];

const StarSVG = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
  </svg>
);

const FloatingSquares = () => (
  <>
    {sparkles.map((sp, i) => (
      <div
        key={i}
        className="fixed text-foreground pointer-events-none z-[1] hidden lg:block sparkle-star"
        style={{
          top: sp.top,
          left: sp.left,
          right: sp.right,
          animationDelay: `${sp.delay}s`,
          opacity: 0.5,
        }}
      >
        <StarSVG size={sp.size} />
      </div>
    ))}
  </>
);

export default FloatingSquares;
