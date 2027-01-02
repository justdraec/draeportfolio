import { useEffect, useRef, useState } from "react";
import MotionFeature from "@/components/MotionFeature";
import MotionGrowth from "@/components/MotionGrowth";
import type { MotionChapter, MotionHit, MotionInsights } from "@/data/motionStory";
import type { ProjectShot } from "@/data/projectShowcase";
import "./motion-page.css";

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EE59D]";

interface Props {
  insights: MotionInsights;
  hits: MotionHit[];
  chapters: MotionChapter[];
}

/** The growth so far, the biggest hits, then the videos by type of work. Full videos load only once opened in the player. */
const MotionChapters = ({ insights, hits, chapters }: Props) => {
  const all = [...hits.map((h) => h.shot), ...chapters.flatMap((c) => [...c.videos, ...(c.wide ?? [])])];
  const [open, setOpen] = useState<number | null>(null);
  const playerRef = useRef<HTMLDialogElement>(null);
  const isOpen = open !== null;
  const shot = isOpen ? all[open] : null;

  useEffect(() => {
    const player = playerRef.current;
    if (isOpen && player && !player.open) player.showModal?.();
  }, [isOpen]);

  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + all.length) % all.length));

  // Closing the dialog itself puts the keyboard focus back on the video that opened it.
  const close = () => {
    if (playerRef.current?.open && playerRef.current.close) playerRef.current.close();
    setOpen(null);
  };

  const onPlayerKey = (e: React.KeyboardEvent) => {
    // Keep keys in the player: Escape would otherwise also close the project page behind it.
    e.stopPropagation();
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
    // On the video itself, the arrow keys skip through that video.
    if (e.target instanceof HTMLVideoElement) return;
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };

  const feature = (hit: MotionHit, flip = false) => (
    <MotionFeature key={hit.shot.src} hit={hit} flip={flip} onPlay={() => setOpen(all.indexOf(hit.shot))} />
  );

  const tile = (video: ProjectShot, wide = false) => (
    <li key={video.src}>
      <button
        type="button"
        aria-label={`Play ${video.caption}`}
        onClick={() => setOpen(all.indexOf(video))}
        className="mreel-thumb"
      >
        <img src={video.src} alt="" width={wide ? 1280 : 720} height={wide ? 720 : 1280} loading="lazy" decoding="async" />
      </button>
    </li>
  );

  return (
    <section id="all-samples" aria-label="All Motion samples" className="mreel-chapters">
      <MotionGrowth insights={insights} />
      {hits.filter((h) => h.size === "big").map((hit, i) => feature(hit, i % 2 === 1))}
      <div className="mreel-trio">{hits.filter((h) => h.size === "small").map((hit) => feature(hit))}</div>
      {chapters.map((c) => (
        <section key={c.title} aria-label={c.title} className="mreel-chapter">
          <h2 className="font-display uppercase text-[28px] sm:text-[48px] leading-none">{c.title}</h2>
          <p className="mt-3 max-w-[56ch] text-[15px] sm:text-[17px] leading-relaxed">{c.line}</p>
          <ul className="mreel-grid">{c.videos.map((v) => tile(v))}</ul>
          {c.wide && <ul className="mreel-wide">{c.wide.map((v) => tile(v, true))}</ul>}
        </section>
      ))}

      {shot && (
        <dialog
          ref={playerRef}
          aria-label={shot.caption}
          onKeyDown={onPlayerKey}
          onClose={() => setOpen(null)}
          className="m-0 h-[100dvh] w-screen max-h-none max-w-none bg-black/95 p-0 text-white"
        >
          <div className="flex h-full flex-col items-center justify-center gap-4 px-4 pt-[72px] pb-[72px] sm:px-20 sm:pb-6">
            {shot.youtubeId ? (
              <iframe
                key={shot.youtubeId}
                src={`https://www.youtube-nocookie.com/embed/${shot.youtubeId}?autoplay=1&playsinline=1&rel=0`}
                title={shot.caption}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="min-h-0 flex-1 aspect-[9/16] max-w-full border-0 rounded-lg bg-black"
              />
            ) : (
              <video
                key={shot.videoSrc}
                src={shot.videoSrc}
                poster={shot.src}
                controls
                autoPlay
                playsInline
                className="min-h-0 max-h-full max-w-full rounded-lg bg-black"
              />
            )}
            <p aria-live="polite" className="shrink-0 text-center text-[14px] text-white/85">{shot.caption}</p>
          </div>
          <button type="button" autoFocus onClick={close} className={`absolute right-4 top-4 h-11 rounded-full bg-white px-5 text-[13px] font-bold text-black ${FOCUS}`}>
            Close
          </button>
          <button type="button" aria-label="Previous video" onClick={() => step(-1)} className={`absolute left-4 bottom-4 sm:bottom-1/2 h-11 w-11 rounded-full bg-white text-black text-lg ${FOCUS}`}>
            ←
          </button>
          <button type="button" aria-label="Next video" onClick={() => step(1)} className={`absolute right-4 bottom-4 sm:bottom-1/2 h-11 w-11 rounded-full bg-white text-black text-lg ${FOCUS}`}>
            →
          </button>
        </dialog>
      )}
    </section>
  );
};

export default MotionChapters;
