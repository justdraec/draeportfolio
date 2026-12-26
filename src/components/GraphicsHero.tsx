import { useEffect, useRef, useState, type CSSProperties } from "react";
import { solidOn, type GraphicsSlide } from "@/data/graphicsStory";

const HOLD_MS = 1700;
const SWIPE_PX = 40;

const PILL =
  "inline-flex items-center justify-center min-h-[46px] rounded-full px-5 text-[14px] font-bold border-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 focus-visible:ring-offset-transparent";

interface Props {
  slides: GraphicsSlide[];
  /** Index of the slide in front; the page header takes its text colour from it too. */
  current: number;
  onChange: (index: number) => void;
  reduceMotion: boolean;
  onSeeStory: () => void;
}

/** A deck of slides passes by, and the whole screen takes the colour of the one in front. */
const GraphicsHero = ({ slides, current, onChange, reduceMotion, onSeeStory }: Props) => {
  const [paused, setPaused] = useState(reduceMotion);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const deckRef = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; moved: boolean }>({ x: 0, moved: false });

  const n = slides.length;
  const { color, ink } = slides[current];
  const running = !paused && inView && pageVisible;

  // Rest while the deck is off screen or the browser tab is hidden.
  useEffect(() => {
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined" && deckRef.current) {
      observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
      observer.observe(deckRef.current);
    }
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => onChange((current + 1) % n), HOLD_MS);
    return () => clearTimeout(timer);
  }, [running, current, n, onChange]);

  const onPointerUp = (e: React.PointerEvent) => {
    const dx = e.clientX - swipe.current.x;
    swipe.current.moved = Math.abs(dx) > SWIPE_PX;
    if (swipe.current.moved) onChange((current + (dx < 0 ? 1 : n - 1)) % n);
  };

  return (
    <div
      className="gfx-hero gfx-fade relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden px-5 pt-[84px] pb-8"
      style={{ background: color, color: ink }}
    >
      <h2 className="gfx-headline font-display uppercase text-center">Made to stop the scroll</h2>

      <div
        ref={deckRef}
        role="group"
        aria-label="Laundrae carousel, 8 slides"
        className="gfx-deck"
        onPointerDown={(e) => (swipe.current = { x: e.clientX, moved: false })}
        onPointerUp={onPointerUp}
      >
        {slides.map((s, i) => {
          // Shortest way round the loop: -1 is just left of the front slide, 1 just right.
          let offset = (i - current + n) % n;
          if (offset > n / 2) offset -= n;
          const far = Math.abs(offset) > 2;
          return (
            <button
              key={s.src}
              type="button"
              aria-label={s.caption}
              aria-current={offset === 0 || undefined}
              aria-hidden={far || undefined}
              tabIndex={far ? -1 : 0}
              // A swipe also ends in a click on the slide under the finger: only a real tap or key press counts.
              onClick={(e) => (e.detail === 0 || !swipe.current.moved) && onChange(offset === 0 ? (current + 1) % n : i)}
              className={`gfx-slide ${far ? "is-far" : ""}`}
              style={{ "--offset": offset, "--depth": Math.min(3, Math.abs(offset)) } as CSSProperties}
            >
              <img src={s.src} alt="" width={1080} height={1350} draggable={false} />
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap justify-center gap-2.5">
        <button type="button" onClick={onSeeStory} className={PILL} style={solidOn(slides[current])}>
          See the work
        </button>
        <button type="button" onClick={() => setPaused((p) => !p)} className={`gfx-fade ${PILL} min-w-[92px]`} style={{ borderColor: ink }}>
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </div>
  );
};

export default GraphicsHero;
