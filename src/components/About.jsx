import { personal, roles } from "../data";
import { useState } from "react";
import useScene from "../motion/useScene";
import terminal from "../motion/terminal";
export default function About() {
  const section = useScene(terminal);
  const [showTerminal, setShowTerminal] = useState(false);
  return (
    <section ref={section} id="about">
      <div className="viewport">
        <div className="band about">
          <div className="bio-grid">
            <button
              type="button"
              className="terminal-toggle"
              aria-controls="profile-terminal"
              aria-expanded={showTerminal}
              onClick={() => setShowTerminal(!showTerminal)}
            >
              <span aria-hidden="true">{showTerminal ? "←" : ">_"}</span>
              {showTerminal ? "Profile" : "Terminal"}
            </button>
            <div className="intro">
              <div className="cap">05 / About</div>
              <h2>
                About <i>me</i>
              </h2>
              <p className="bio">
                I’m Rafsun, a software engineer in Dhaka. I build web and mobile apps with React and
                Flutter, along with the APIs behind them.
              </p>
              <p>
                At East West University, I taught as an undergraduate and graduate assistant. My
                thesis explored how deep learning can turn medical images into radiology reports.
              </p>
              <div className="education">
                <div className="degree current-degree">
                  <div className="meta">
                    BRAC University &nbsp;/&nbsp; <span>Oct 2026 – Ongoing</span>
                  </div>
                  <h3>M.Sc. in Computer Science and Engineering</h3>
                </div>
                <div className="degree">
                  <div className="meta">East West University &nbsp;/&nbsp; 2025</div>
                  <h3>B.Sc. in Computer Science and Engineering</h3>
                  <p>Summa Cum Laude · CGPA 3.91 / 4.00</p>
                </div>
                <details>
                  <summary>Scholarships</summary>
                  <p>
                    Dean’s Scholarship · Fall 2022 and Fall 2024
                    <br />
                    Merit Scholarship · Fall 2023
                  </p>
                </details>
              </div>
            </div>
            <div id="profile-terminal" className="term" aria-label="Rafsun’s interactive profile terminal">
              <div className="termbar">
                <span className="lights" aria-hidden="true">
                  <b></b>
                  <b></b>
                  <b></b>
                </span>
                <span>rafsun@portfolio:~$</span>
                <div className="transport">
                  <button type="button" className="term-pause" aria-label="Pause typing">
                    <svg viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
                      <path className="hold" d="M4 3H7V15H4ZM11 3H14V15H11Z" />
                      <path className="play" d="M4 2L16 9L4 16Z" />
                    </svg>
                  </button>
                  <button type="button" className="term-replay" aria-label="Replay terminal">
                    <svg
                      viewBox="0 0 18 18"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.7"
                      aria-hidden="true"
                    >
                      <path d="M2.5 3v4H7M3 7a6.3 6.3 0 1 1 .5 5.7" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="termtext">
                <div className="cmdblock">
                  <button type="button" className="command" aria-label="Run whoami">
                    <span>whoami</span>
                  </button>
                  <div className="response facts">
                    <div>
                      <b>name</b> Rafsun Islam Taskin
                    </div>
                    <div>
                      <b>role</b> {roles[0].title}
                    </div>
                    <div>
                      <b>company</b> {roles[0].employer}
                    </div>
                    <div>
                      <b>location</b> {personal.location}
                    </div>
                  </div>
                </div>
                <div className="cmdblock">
                  <button type="button" className="command" aria-label="Run cat skills.json">
                    <span>cat skills.json</span>
                  </button>
                  <div className="response json">
                    <div>&#123;</div>
                    <div>
                      {" "}
                      <b>"frontend"</b>: [<em>"React"</em>, <em>"Tailwind"</em>],
                    </div>
                    <div>
                      {" "}
                      <b>"mobile"</b>: [<em>"Flutter"</em>, <em>"Dart"</em>],
                    </div>
                    <div>
                      {" "}
                      <b>"backend"</b>: [<em>"C#"</em>, <em>".NET"</em>, <em>"Node.js"</em>,{" "}
                      <em>"Python"</em>, <em>"PHP"</em>],
                    </div>
                    <div>
                      {" "}
                      <b>"database"</b>: [<em>"MySQL"</em>, <em>"SQL Server"</em>]
                    </div>
                    <div>&#125;</div>
                  </div>
                </div>
                <div className="cmdblock">
                  <button type="button" className="command" aria-label="Run npm run hire-ready">
                    <span>npm run hire-ready</span>
                  </button>
                  <div className="response checks">
                    <div>
                      Current study <span>MSCCSE · BRACU</span>
                    </div>
                    <div>
                      B.Sc. CGPA <span>3.91 / 4.00</span>
                    </div>
                    <div>
                      Selected projects <span>05</span>
                    </div>
                    <div>
                      Journal article <span>01</span>
                    </div>
                    <div className="done">Portfolio ready.</div>
                  </div>
                </div>
              </div>
              <div className="term-result" role="status" hidden></div>
              <div className="prompt">
                <span aria-hidden="true">$</span>
                <input
                  type="text"
                  autoComplete="off"
                  placeholder="Type help for commands"
                  maxLength="44"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck="false"
                  aria-label="Portfolio command"
                />
                <button type="button" aria-label="Run command">
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M17 4v8H3m5-5-5 5 5 5" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
