import Arrow from "./Arrow";
import { personal, roles } from "../data";
import useScene from "../motion/useScene";
import orbit from "../motion/orbit";
export default function Hero() {
  const section = useScene(orbit);
  return (
    <section ref={section} id="home" tabIndex={-1} aria-label="React Orbit">
      <div className="viewport">
        <div className="e3 orbit" aria-label="React orbit">
          <div className="banner">
            <h1>
              Rafsun Islam <i>Taskin</i>
            </h1>
            <div className="role">
              <span className="status">{roles[0].title}</span>
              <span className="cap">
                {roles[0].employer} · {personal.location.split(",")[0]}
              </span>
            </div>
          </div>
          <div className="model">
            <canvas aria-label="Six React components orbit App.jsx. Drag to rotate, or tap a component to inspect it."></canvas>
          </div>
          <footer>
            <div className="row">
              <a className="go action" href="#projects">
                View work
              </a>
              <a className="hero-contact action" href="#contact">
                Contact
              </a>
            </div>
            <div className="info">
              <button aria-label="Previous component">
                <Arrow direction="left" />
              </button>
              <a className="file" aria-live="polite" href="#experience">
                <strong>App.jsx</strong>
                <span className="module-caption">
                  <span className="module-description">Explore the React components</span>
                  <Arrow direction="down" />
                </span>
              </a>
              <button aria-label="Next component">
                <Arrow direction="right" />
              </button>
            </div>
            <button className="motion" aria-label="Pause animation"></button>
          </footer>
        </div>
      </div>
    </section>
  );
}
