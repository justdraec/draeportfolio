import { useEffect, useRef, useState } from "react";
import "./motion-page.css";

const MS_PER_VIDEO = 3400;

interface Props {
  loops: { poster: string; src: string }[];
  reduceMotion: boolean;
  onWatch: () => void;
}

/** A row of silent video moments drifting sideways, the middle one largest. */
const MotionWallHero = ({ loops, reduceMotion, onWatch }: Props) => {
  const [paused, setPaused] = useState(reduceMotion);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const wallRef = useRef<HTMLDivElement>(null);
  const drift = useRef(0);
  // Shown twice over, so even a very wide screen never sees the row run out.
  const tiles = [...loops, ...loops];
  const running = !paused && inView && pageVisible;

  // Rest while the wall is off screen or the browser tab is hidden.
  useEffect(() => {
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined" && wallRef.current) {
      observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
      observer.observe(wallRef.current);
    }
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    const wall = wallRef.current;
    if (!wall) return;
    const items = [...wall.children] as HTMLElement[];
    const n = items.length;

    const place = () => {
      const reach = wall.clientWidth / 2 / (items[0].offsetWidth || 1) + 1;
      items.forEach((item, i) => {
        // How many places this video sits from the middle, wrapping around at the ends.
        const x = ((((i - drift.current + n / 2) % n) + n) % n) - n / 2;
        const seen = Math.abs(x) < reach;
        item.style.transform = `translateX(calc(-50% + ${x * 98}%)) scale(${Math.max(0.72, 1 - Math.abs(x) * 0.16)})`;
        item.style.visibility = seen ? "visible" : "hidden";
        const video = item.firstElementChild as HTMLVideoElement;
        const shouldPlay = running && seen;
        if (shouldPlay && video.paused) video.play()?.catch(() => undefined);
        if (!shouldPlay && !video.paused) video.pause();
      });
    };

    place();
    window.addEventListener("resize", place);
    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      // Capped, so the row never jumps after a slow frame.
      if (last) drift.current = (drift.current + Math.min(60, now - last) / MS_PER_VIDEO) % n;
      last = now;
      place();
      frame = requestAnimationFrame(tick);
    };
    if (running) frame = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("resize", place);
      cancelAnimationFrame(frame);
      wall.querySelectorAll("video").forEach((video) => !video.paused && video.pause());
    };
  }, [running]);

  return (
    <div className="mreel-hero">
      <h2 className="mreel-headline font-display uppercase">Videos made to stop the scroll</h2>
      <div ref={wallRef} role="img" aria-label="Moments from Drae's ads and explainer videos" className="mreel-wall">
        {tiles.map((loop, i) => (
          <div key={i} className="mreel-tile">
            <video src={loop.src} poster={loop.poster} muted loop playsInline preload="none" tabIndex={-1} />
          </div>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2.5">
        <button type="button" onClick={onWatch} className="mreel-pill is-main">
          Watch them
        </button>
        <button type="button" onClick={() => setPaused((p) => !p)} className="mreel-pill">
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </div>
  );
};

export default MotionWallHero;
