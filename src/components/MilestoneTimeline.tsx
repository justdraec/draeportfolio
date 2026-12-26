import { useEffect, useRef, useState } from "react";
import type { Milestone } from "@/data/appMilestones";

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EE59D]";
const THEME_FOCUS = "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-current";

interface Props {
  milestones: Milestone[];
  title: string;
  heading?: string;
  /** Background and text colour; without it the story sits on the page's black. */
  theme?: { color: string; ink: string };
}

/** The story of a project, oldest milestone first. Any image opens full size with arrows. */
const MilestoneTimeline = ({ milestones, title, heading = "How I got here", theme }: Props) => {
  const all = milestones.flatMap((m) => m.shots.map((shot) => ({ ...shot, step: m.title })));
  const [open, setOpen] = useState<number | null>(null);
  const viewerRef = useRef<HTMLDialogElement>(null);
  const isOpen = open !== null;

  useEffect(() => {
    const viewer = viewerRef.current;
    if (isOpen && viewer && !viewer.open) viewer.showModal?.();
  }, [isOpen]);

  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + all.length) % all.length));

  const onViewerKey = (e: React.KeyboardEvent) => {
    // Keep keys in the viewer: Escape would otherwise also close the project page behind it.
    e.stopPropagation();
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(null);
    }
  };

  const thumb = (index: number, className: string, imgClassName: string) => {
    const shot = all[index];
    return (
      <button
        type="button"
        aria-label={`Enlarge ${shot.caption}, ${shot.step}`}
        onClick={() => setOpen(index)}
        className={`group block overflow-hidden rounded-xl bg-[#111] border border-white/10 cursor-zoom-in ${theme ? THEME_FOCUS : FOCUS} ${className}`}
      >
        <img
          src={shot.src}
          alt=""
          width={shot.width}
          height={shot.height}
          loading="lazy"
          decoding="async"
          className={imgClassName}
        />
      </button>
    );
  };

  let offset = 0;

  return (
    <section id="all-samples" aria-label={`How ${title} was designed`} className="px-5 sm:px-10 pt-14 pb-24" style={theme && { background: theme.color, color: theme.ink }}>
      <div className="mx-auto max-w-[1180px]">
        <h2 className="font-display uppercase text-[28px] sm:text-[48px] leading-none">{heading}</h2>
        <ol className="mt-12 sm:mt-16">
          {milestones.map((m) => {
            const start = offset;
            offset += m.shots.length;
            return (
              <li
                key={m.title}
                className={`relative border-l ${theme ? "border-current" : "border-white/20"} pl-6 sm:pl-12 pb-20 sm:pb-28 last:pb-0`}
              >
                <span aria-hidden className={`absolute -left-[7px] top-1 h-[13px] w-[13px] rounded-full ${theme ? "bg-current" : "bg-[#00c5ad]"}`} />
                {m.date && <p className="text-[14px] leading-none opacity-80 pt-1">{m.date}</p>}
                <h3 className="mt-3 font-display uppercase text-[26px] sm:text-[40px] leading-none">{m.title}</h3>
                <p className="mt-3 max-w-[56ch] text-[15px] sm:text-[17px] leading-relaxed opacity-80">{m.line}</p>
                <div className="mt-7">{thumb(start, m.shots[0].height > m.shots[0].width ? "w-full sm:max-w-[560px]" : "w-full", "block w-full h-auto")}</div>
                <ul
                  className="mt-3 sm:mt-4 flex gap-3 sm:gap-4 overflow-x-auto sm:overflow-visible sm:flex-wrap pb-2 sm:pb-0"
                  aria-label={`More from ${m.title}`}
                >
                  {m.shots.slice(1).map((shot, k) => (
                    <li key={shot.src} className="shrink-0">
                      {thumb(start + 1 + k, "", "block h-[180px] w-auto max-w-none sm:max-w-full")}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>

      {open !== null && (
        <dialog
          ref={viewerRef}
          aria-label={all[open].caption}
          onKeyDown={onViewerKey}
          onClose={() => setOpen(null)}
          onClick={(e) => e.target === e.currentTarget && setOpen(null)}
          className="m-0 h-[100dvh] w-screen max-h-none max-w-none bg-black/95 p-0 text-white"
        >
          <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-4 px-4 py-16 sm:px-20">
            <img
              src={all[open].src}
              alt={all[open].caption}
              width={all[open].width}
              height={all[open].height}
              className="pointer-events-auto min-h-0 w-auto h-auto max-w-full max-h-full object-contain rounded-lg"
            />
            <p aria-live="polite" className="shrink-0 text-center text-[14px] text-white/85">
              {all[open].step} · {all[open].caption}
            </p>
          </div>
          <button type="button" autoFocus onClick={() => setOpen(null)} className={`absolute right-4 top-4 h-11 rounded-full bg-white px-5 text-[13px] font-bold text-black ${FOCUS}`}>
            Close
          </button>
          <button type="button" aria-label="Previous image" onClick={() => step(-1)} className={`absolute left-4 bottom-4 sm:bottom-1/2 h-11 w-11 rounded-full bg-white text-black text-lg ${FOCUS}`}>
            ←
          </button>
          <button type="button" aria-label="Next image" onClick={() => step(1)} className={`absolute right-4 bottom-4 sm:bottom-1/2 h-11 w-11 rounded-full bg-white text-black text-lg ${FOCUS}`}>
            →
          </button>
        </dialog>
      )}
    </section>
  );
};

export default MilestoneTimeline;
