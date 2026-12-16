import Arrow from "./Arrow";
import { projects as work } from "../data";
import DeliveryCity from "../art/DeliveryCity";
import TicketPrinter from "../art/TicketPrinter";
import Vault from "../art/Vault";
import useScene from "../motion/useScene";
import projects from "../motion/projects";
const demos = [
  <div className="scene-tile gd-delivery">
    <button type="button" className="demo" aria-label="Dispatch delivery van">
      <span className="gd-stage">
        <DeliveryCity />
        <canvas className="gd-truck" width="1088" height="820" aria-hidden="true"></canvas>
      </span>
    </button>
    <div className="gd-steps" role="group" aria-label="Shipment tracking demo">
      <button type="button" aria-pressed="true">
        Pickup
      </button>
      <i></i>
      <button type="button" aria-pressed="false">
        In transit
      </button>
      <i></i>
      <button type="button" aria-pressed="false">
        Delivered
      </button>
    </div>
    <button className="stopcity" aria-label="Pause project animation"></button>
  </div>,
  <div className="scene-tile">
    <button type="button" className="demo drag-demo">
      <canvas className="sim-art flat-canvas" width="1088" height="820" aria-hidden="true"></canvas>
      <span className="demo-label">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 10A8 8 0 1 1 6 18M4 4V10H10" />
        </svg>
        <span className="cue">Drag to turn · Floor plan</span>
      </span>
    </button>
    <button className="stopcity" aria-label="Pause project animation"></button>
  </div>,
  <div className="scene-tile">
    <button type="button" className="demo">
      <TicketPrinter />
      <span className="demo-label">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 9V3H18V9M6 17H3V9H21V17H18M6 14H18V21H6Z" />
        </svg>
        <span className="cue">Print a ticket</span>
      </span>
    </button>
    <button className="stopcity" aria-label="Pause project animation"></button>
  </div>,
  <div className="scene-tile">
    <button type="button" className="demo">
      <Vault />
      <span className="demo-label">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 11V8A6 6 0 0 1 18 8V11M4 11H20V21H4ZM12 14V18" />
        </svg>
        <span className="cue">Open vault</span>
      </span>
    </button>
    <button className="stopcity" aria-label="Pause project animation"></button>
  </div>,
  <div className="scene-tile">
    <button type="button" className="demo drag-demo">
      <canvas className="sim-art net-canvas" width="1088" height="820" aria-hidden="true"></canvas>
      <span className="demo-label">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 6H6C11 6 13 18 18 18H21M3 18H6C11 18 13 6 18 6H21M18 3L21 6 18 9M18 15L21 18 18 21" />
        </svg>
        <span className="cue">Drag to spin · Reroute</span>
      </span>
    </button>
    <button className="stopcity" aria-label="Pause project animation"></button>
  </div>,
];
const icons = [
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    fill="none"
    aria-hidden="true"
  >
    <path d="M2 5h12v12H8m-4 0H2V5m12 4h4l4 5v3h-2m-4 0h-2M8 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0m12 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0" />
  </svg>,
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    fill="none"
    aria-hidden="true"
  >
    <path d="M3 21h18M5 21V4h10v17M15 9h5v12M8 8h3m-3 4h3M8 16h3" />
  </svg>,
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    fill="none"
    aria-hidden="true"
  >
    <path d="M4 18h16V6q0-3-8-3T4 6ZM4 12h16M4 7h16M7 15h1M16 15h1M6 18v3M18 18v3" />
  </svg>,
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    fill="none"
    aria-hidden="true"
  >
    <path d="M2 9l10-6 10 6ZM6 12v6M12 12v6M18 12v6M2 21h20" />
  </svg>,
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    fill="none"
    aria-hidden="true"
  >
    <path d="M9 3h6v5H9ZM2 16h6v5H2ZM16 16h6v5h-6ZM12 8v4M5 16v-4h14v4" />
  </svg>,
];
export default function Projects() {
  const section = useScene(projects);
  return (
    <section ref={section} id="projects" aria-label="Selected projects">
      <div className="viewport">
        <div className="band projects">
          <div className="project-head">
            <div>
              <div className="cap">02 / Projects</div>
              <h2>
                Selected <i>work</i>
              </h2>
            </div>
            <div className="browse">
              <span className="counter" aria-live="polite">
                01 / 05
              </span>
              <button type="button" aria-label="Previous project">
                <Arrow direction="left" />
              </button>
              <button type="button" aria-label="Next project">
                <Arrow direction="right" />
              </button>
            </div>
          </div>
          <div className="exhibits">
            {work.map((project, index) => (
              <article
                key={project.name}
                className="case"
                id={"work-" + index}
                hidden={index !== 0}
                aria-label={project.name}
              >
                {demos[index]}
                <div className="case-info">
                  <div className="case-meta">
                    {project.demoUrl && <span className="is-live">Live</span>}
                    {project.type}
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="technologies">{project.tags.join(" · ")}</div>
                  <div className="case-links">
                    {project.demoUrl && (
                      <a
                        className="work-action action"
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Visit website <Arrow />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        className={project.demoUrl ? "source" : "work-action action"}
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub <Arrow />
                      </a>
                    )}
                    <button
                      type="button"
                      className="scope-btn"
                      aria-expanded="false"
                      aria-controls={"scope-" + index}
                    >
                      Project details
                    </button>
                  </div>
                </div>
                <div className="case-scope" id={"scope-" + index} hidden>
                  {project.details.map(({ title, text }) => (
                    <div key={title}>
                      <h4>{title}</h4>
                      <p>{text}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="project-list" role="group" aria-label="Choose a project">
            {work.map((project, index) => (
              <button
                key={project.name}
                type="button"
                className="select-work"
                aria-pressed={index === 0}
                aria-controls={"work-" + index}
                aria-label={project.name}
              >
                {icons[index]}
                <Arrow direction="up" />
                <span className="project-name">{project.shortName}</span>
                <span className="project-abbr">{project.mobileName}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
