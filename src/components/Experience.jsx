import Arrow from "./Arrow";
import { roles } from "../data";
import Badge from "../art/Badge";
import useScene from "../motion/useScene";
import badge from "../motion/badge";
export default function Experience() {
  const section = useScene(badge);
  return (
    <section ref={section} id="experience" aria-label="Experience">
      <div className="viewport">
        <div className="band experience">
          <div className="career-head">
            <div className="cap">01 / Experience</div>
            <h2>
              Work &amp; <i>teaching</i>
            </h2>
          </div>
          <div
            className="career-list"
            role="group"
            aria-label="Select a role to display on the badge"
          >
            {roles.map((role, i) => (
              <button
                key={role.title}
                className="position"
                type="button"
                aria-pressed={i === 0}
                data-year={role.year}
              >
                <span className="position-head">
                  <span className="employer">{role.employer}</span>
                  <span className="tenure">{role.tenure}</span>
                </span>
                <span className="role-name">{role.title}</span>
                <Arrow direction="right" />
              </button>
            ))}
          </div>
          <div className="ex-stage">
            <button
              className="pass-handle"
              type="button"
              aria-label="Drag left or tap for the next role. Drag right for the previous role."
            >
              <Badge />
            </button>
            <div className="pass-foot">
              <span className="pass-hint">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M1 10H19M5 6L1 10 5 14M15 6L19 10 15 14" />
                </svg>
                Drag or tap to switch
              </span>
              <button
                className="ex-motion"
                type="button"
                aria-label="Pause badge animation"
              ></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
