import Arrow from "./Arrow";
import { personal } from "../data";
import useScene from "../motion/useScene";
import navigation from "../motion/navigation";
export default function Navbar() {
  const section = useScene(navigation);
  return (
    <header ref={section} className="nm-shell viewport">
      <div className="nm-row">
        <a href="#home" className="nm-mark" aria-label="Rafsun Islam Taskin, home">
          <img className="nm-logo" src="/rt.svg" alt="" width="54" height="54" />
        </a>
        <a
          className="nm-cv"
          href={personal.social.resume}
          target="_blank"
          rel="noopener noreferrer"
        >
          Resume
          <Arrow />
        </a>
        <button
          className="nm-toggle"
          type="button"
          aria-expanded="false"
          aria-controls="md-drawer"
          aria-label="Open navigation"
        >
          <span>Menu</span>
          <i aria-hidden="true"></i>
        </button>
        <nav id="rt-nav" aria-label="Portfolio">
          <a href="#home" aria-current="location">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1Z" />
            </svg>
            <span>Home</span>
          </a>
          <a href="#experience">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 7h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V9q0-2 2-2ZM8 7V5q0-2 2-2h4q2 0 2 2v2M2 12q10 4 20 0M12 13v3" />
            </svg>
            <span>Experience</span>
          </a>
          <a href="#projects">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 7V6q0-2 2-2h5l2 3h9q2 0 2 2v9q0 2-2 2H4q-2 0-2-2ZM2 10h20" />
            </svg>
            <span>Projects</span>
          </a>
          <a href="#skills">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 7 3 12l5 5M16 7l5 5-5 5M14 4l-4 16" />
            </svg>
            <span>Skills</span>
          </a>
          <a href="#research">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14" />
            </svg>
            <span>Research</span>
          </a>
          <a href="#about">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 7.5a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2" />
            </svg>
            <span>About</span>
          </a>
          <a href="#contact">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM2.5 7l9.5 7 9.5-7" />
            </svg>
            <span>Contact</span>
          </a>
          <i className="nm-line" aria-hidden="true"></i>
        </nav>
      </div>
      <div className="md-layer" hidden>
        <div className="md-shade" aria-hidden="true"></div>
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="md-title"
          className="md-drawer"
          id="md-drawer"
        >
          <div className="md-head">
            <h2 id="md-title">Menu</h2>
            <button type="button" className="md-dismiss" aria-label="Close menu">
              <svg
                width="23"
                height="23"
                viewBox="0 0 24 24"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 6l12 12M6 18 18 6" />
              </svg>
            </button>
          </div>
          <div className="md-tail">
            <a
              className="md-resume"
              href={personal.social.resume}
              rel="noopener noreferrer"
              target="_blank"
            >
              View Resume <Arrow />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
