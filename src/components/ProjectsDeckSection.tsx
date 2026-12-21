import { type CSSProperties } from "react";
import { useNavigate } from "react-router-dom";
import { projectShowcases } from "@/data/projectShowcase";

/**
 * Projects as sticky stacked cards (reference portfolio, pin 893331276101478357). Each colour-coded
 * card pins near the top of the screen and the next one slides up over it, leaving a strip of every
 * earlier card showing like a folder tab. Clicking a card opens its own page at /projects/:key.
 */
const ProjectsDeckSection = () => {
  const navigate = useNavigate();

  return (
    <section
      id="projects"
      className="projects-sheet sheet-edge relative bg-white text-black rounded-t-[28px] md:rounded-t-[38px] px-4 sm:px-8 pt-20 md:pt-28"
      style={{ "--last": projectShowcases.length - 1 } as CSSProperties}
    >
      <h2
        className="reveal-heading font-display uppercase tracking-[-0.03em] leading-none text-center"
        style={{ fontSize: "clamp(44px, 7.2vw, 94px)" }}
      >
        PROJECTS
      </h2>

      <ul className="project-stack mt-12 md:mt-16 mx-auto max-w-[1100px]" aria-label="Projects">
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
      </ul>
    </section>
  );
};

export default ProjectsDeckSection;
