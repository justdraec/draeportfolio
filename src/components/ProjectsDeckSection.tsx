import { useEffect, useRef, type CSSProperties } from "react";
import { useNavigate } from "react-router-dom";
import { projectShowcases } from "@/data/projectShowcase";

/**
 * Projects as sticky stacked cards (reference portfolio, pin 893331276101478357). Each colour-coded
 * card pins near the top of the screen and the next one slides up over it, leaving a strip of every
 * earlier card showing like a folder tab. Clicking a card opens its own page at /projects/:key.
 */
const ProjectsDeckSection = () => {
  const navigate = useNavigate();
  const listRef = useRef<HTMLUListElement>(null);

  // Fold (same move as the old drum's stack): as the next card slides up, the pinned card tips back on
  // its top edge into a thin sliver, like a folder filed into a drawer. Skipped for reduced motion.
  useEffect(() => {
    const list = listRef.current;
    if (!list || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const items = Array.from(list.querySelectorAll<HTMLElement>(".project-stack-item"));
      const contact = document.getElementById("contact");
      items.forEach((item, i) => {
        const card = item.firstElementChild as HTMLElement | null;
        const next = items[i + 1];
        if (!card) return;
        let fold = 0;
        const travel = item.offsetHeight; // fold runs while the next card (or Contact) covers this one
        if (next) {
          const pinTop = parseFloat(getComputedStyle(next).top) || 0;
          const left = next.getBoundingClientRect().top - pinTop;
          fold = Math.min(1, Math.max(0, 1 - left / travel));
        } else if (contact && i > 0) {
          // The last card folds into the stack too, as the Contact sheet slides up over it like a door.
          const myPin = parseFloat(getComputedStyle(item).top) || 0;
          const peek = myPin - (parseFloat(getComputedStyle(items[i - 1]).top) || 0);
          const left = contact.getBoundingClientRect().top - (myPin + peek);
          fold = Math.min(1, Math.max(0, 1 - left / travel));
        }
        card.style.transform = fold
          ? // Tip back 66° and push into depth by how far the bottom swings forward, so the sliver
            // narrows away from you (as in the old drum) instead of growing toward the screen.
            `perspective(1400px) translateZ(${(-card.offsetHeight * Math.sin((66 * fold * Math.PI) / 180) - 90 * fold).toFixed(1)}px) rotateX(${(66 * fold).toFixed(2)}deg)`
          : "";
        card.style.filter = fold ? `brightness(${(1 - 0.12 * fold).toFixed(3)})` : "";
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      id="projects"
      className="projects-sheet sheet-edge relative bg-white text-black rounded-t-[28px] md:rounded-t-[38px] px-4 sm:px-8 pt-20 md:pt-28"
      style={{ "--last": projectShowcases.length - 1 } as CSSProperties}
    >
      <h2
        className="projects-heading reveal-heading font-display uppercase tracking-[-0.03em] leading-none text-center"
        style={{ fontSize: "var(--head-size)" }}
      >
        PROJECTS
      </h2>

      <ul ref={listRef} className="project-stack mt-12 md:mt-16 mx-auto max-w-[1100px]" aria-label="Projects">
        {projectShowcases.map((project, i) => (
          <li key={project.key} className="project-stack-item" style={{ "--i": i } as CSSProperties}>
            <button
              type="button"
              aria-label={`Open ${project.title} projects`}
              onClick={() => navigate(`/projects/${project.key}`)}
              className="project-card focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-black/40"
              style={{ background: project.color, color: project.ink }}
            >
              <span aria-hidden="true" className="project-card-bg" style={{ backgroundImage: `url("${project.cover}")` }} />
              <span className="relative h-full grid grid-rows-[1fr_auto] p-5 sm:p-8">
                {/* Title sits dead centre; long words shrink to fit the card (cqw = card width). */}
                <span
                  className="self-center justify-self-center text-center font-display uppercase leading-[0.9]"
                  style={{ fontSize: `min(120px, ${(105 / project.title.length).toFixed(2)}cqw)` }}
                >
                  {project.title}
                </span>
                <span className="justify-self-center">
                  <span className="project-card-open inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em]">
                    Open project →
                  </span>
                </span>
              </span>
            </button>
          </li>
        ))}
        <li aria-hidden="true" className="project-stack-end" />
      </ul>
    </section>
  );
};

export default ProjectsDeckSection;
