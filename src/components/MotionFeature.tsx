import { useEffect, useRef } from "react";
import type { MotionHit } from "@/data/motionStory";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface Props {
  hit: MotionHit;
  /** Puts the video on the right, so two big ones in a row alternate. */
  flip?: boolean;
  onPlay: () => void;
}

/** One high-view video: a silent moment of it beside its numbers. */
const MotionFeature = ({ hit, flip = false, onPlay }: Props) => {
  const loopRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  // Moves only while on screen, and stays a still picture for people who ask for less movement.
  useEffect(() => {
    const loop = loopRef.current;
    if (!loop || reduceMotion || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) loop.play()?.catch(() => undefined);
        else loop.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(loop);
    return () => {
      observer.disconnect();
      if (!loop.paused) loop.pause();
    };
  }, [reduceMotion]);

  return (
    <section aria-label={hit.shot.caption} className={`mreel-hit is-${hit.size} ${flip ? "is-flip" : ""}`}>
      <button type="button" aria-label={`Play ${hit.shot.caption}`} onClick={onPlay} className="mreel-thumb">
        <video ref={loopRef} src={hit.loop} poster={hit.shot.src} muted loop playsInline preload="none" tabIndex={-1} />
      </button>
      <div className="mreel-say">
        <h2 className="font-display uppercase">
          {hit.headline.map((line) => (
            <span key={line} className="block">{line}{" "}</span>
          ))}
        </h2>
        <p>{hit.line}</p>
        <dl>
          {hit.stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd className="font-display">{s.value}</dd>
            </div>
          ))}
        </dl>
        <button type="button" aria-label={`Watch with sound: ${hit.shot.caption}`} onClick={onPlay} className="mreel-pill is-main">
          Watch with sound
        </button>
      </div>
    </section>
  );
};

export default MotionFeature;
