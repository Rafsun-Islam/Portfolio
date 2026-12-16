import Arrow from "./Arrow";
import useScene from "../motion/useScene";
import keypad from "../motion/keypad";
export default function Skills() {
  const section = useScene(keypad);
  return (
    <section ref={section} id="skills" aria-label="Technical skills">
      <div className="viewport">
        <div className="band desk">
          <div className="sk-heading">
            <div className="cap">03 / Technical skills</div>
            <h2>
              My <i>toolkit</i>
            </h2>
          </div>
          <div className="instrument" aria-label="Interactive skill keypad">
            <div className="pad-stage">
              <div className="device">
                <svg className="cord" viewBox="0 0 390 170" fill="none" aria-hidden="true">
                  <defs>
                    <path
                      id="sk-cord"
                      d="M359 160C362 36 262 30 191 96S68 183-12 97Q-89 17-197 93"
                    />
                    <linearGradient id="sk-plug">
                      <stop stopColor="#141821" />
                      <stop offset=".19" stopColor="#575960" />
                      <stop offset=".7" stopColor="#27272c" />
                      <stop offset="1" stopColor="#08090c" />
                    </linearGradient>
                  </defs>
                  <g strokeWidth="15">
                    <use href="#sk-cord" stroke="#060914" transform="translate(0 4)" />
                    <use href="#sk-cord" stroke="#103086" />
                    <use
                      href="#sk-cord"
                      stroke="#2156db"
                      strokeWidth="12"
                      transform="translate(0 -1.6)"
                    />
                    <use
                      href="#sk-cord"
                      stroke="#4c84fa"
                      strokeWidth="6"
                      transform="translate(-1 -3.5)"
                    />
                    <use
                      href="#sk-cord"
                      stroke="#a0caff"
                      strokeWidth="1.7"
                      transform="translate(-1 -5)"
                      opacity=".65"
                    />
                    <use
                      href="#sk-cord"
                      strokeWidth="14"
                      strokeDasharray=".85 2.1"
                      stroke="#040b29"
                      opacity=".45"
                    />
                  </g>
                  <rect x="346" y="116" width="25" height="28" rx="4" fill="url(#sk-plug)" />
                  <path d="M346 122h25m-25 6h25m-25 5h25" stroke="#0a0b10" strokeWidth="2" />
                  <rect
                    x="340"
                    y="137"
                    width="37"
                    height="32"
                    rx="4"
                    fill="url(#sk-plug)"
                    stroke="#090b11"
                  />
                  <path d="M340 144h37" stroke="#659bff" strokeWidth="3" />
                </svg>
                <div className="chassis">
                  <div className="sk-panel">
                    <button className="sk-play" aria-label="Pause automatic key presses">
                      <span></span>
                    </button>
                    <div className="sk-display" aria-hidden="true">
                      <strong>React</strong>
                      <span>
                        <i style={{ "--dt": "0s", "--ht": "55.0%" }}></i>
                        <i style={{ "--dt": "-0.24s", "--ht": "69.3%" }}></i>
                        <i style={{ "--dt": "-0.48s", "--ht": "77.4%" }}></i>
                        <i style={{ "--dt": "-0.72s", "--ht": "75.8%" }}></i>
                        <i style={{ "--dt": "-0.96s", "--ht": "65.2%" }}></i>
                        <i style={{ "--dt": "-1.2s", "--ht": "50.2%" }}></i>
                        <i style={{ "--dt": "-0.21s", "--ht": "37.3%" }}></i>
                        <i style={{ "--dt": "-0.45s", "--ht": "32.0%" }}></i>
                        <i style={{ "--dt": "-0.69s", "--ht": "36.7%" }}></i>
                        <i style={{ "--dt": "-0.93s", "--ht": "49.2%" }}></i>
                        <i style={{ "--dt": "-1.17s", "--ht": "64.3%" }}></i>
                        <i style={{ "--dt": "-0.18s", "--ht": "75.4%" }}></i>
                      </span>
                    </div>
                    <button className="sk-dial" aria-label="Next skill. Drag sideways to browse.">
                      <span></span>
                    </button>
                  </div>
                  <div className="keys-tray" role="group" aria-label="Select a technology">
                    <button
                      className="switch ivory"
                      aria-pressed="true"
                      aria-label="React"
                      aria-controls="sk-example"
                    >
                      <span className="key-base">
                        <span className="key-face">
                          <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                            <g fill="none" stroke="currentColor" strokeWidth="1.55">
                              <ellipse
                                cx="16"
                                cy="16"
                                rx="14.6"
                                ry="5.7"
                                transform="rotate(0 16 16)"
                              />
                              <ellipse
                                cx="16"
                                cy="16"
                                rx="14.6"
                                ry="5.7"
                                transform="rotate(60 16 16)"
                              />
                              <ellipse
                                cx="16"
                                cy="16"
                                rx="14.6"
                                ry="5.7"
                                transform="rotate(120 16 16)"
                              />
                            </g>
                            <circle cx="16" cy="16" r="2.7" />
                          </svg>
                        </span>
                      </span>
                    </button>
                    <button
                      className="switch ivory"
                      aria-pressed="false"
                      aria-label="JavaScript"
                      aria-controls="sk-example"
                    >
                      <span className="key-base">
                        <span className="key-face">
                          <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                            <rect x="3" y="3" width="26" height="26" rx="2" />
                            <text
                              x="18.2"
                              y="26.4"
                              fill="var(--capColor)"
                              fontFamily="Arial"
                              fontSize="15.5"
                              fontWeight="700"
                              textAnchor="middle"
                            >
                              JS
                            </text>
                          </svg>
                        </span>
                      </span>
                    </button>
                    <button
                      className="switch ivory"
                      aria-pressed="false"
                      aria-label="Vite"
                      aria-controls="sk-example"
                    >
                      <span className="key-base">
                        <span className="key-face">
                          <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                            <path opacity=".78" d="M1 5l14 24q1 1 2 0L31 5 19 7l-5 11 1-10z" />
                            <path d="M12 3L24 1l-4 9 4-1-11 18 2.8-12-5 1z" />
                          </svg>
                        </span>
                      </span>
                    </button>
                    <button
                      className="switch ivory"
                      aria-pressed="false"
                      aria-label="Tailwind CSS"
                      aria-controls="sk-example"
                    >
                      <span className="key-base">
                        <span className="key-face">
                          <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                            <path
                              d="M16 6Q10 6 8 13C11 9 15 11 18 14C22 17 29 16 31 9C24 15 23 6 16 6M9 16Q3 16 1 23C4 19 8 21 11 24C15 27 22 26 24 19C17 25 16 16 9 16"
                              transform="translate(0 2) scale(1 .85)"
                            />
                          </svg>
                        </span>
                      </span>
                    </button>
                    <button
                      className="switch graphite"
                      aria-pressed="false"
                      aria-label="C#"
                      aria-controls="sk-example"
                    >
                      <span className="key-base">
                        <span className="key-face">
                          <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                            <path d="M16 1L29 8.5v15L16 31 3 23.5v-15Z" />
                            <text
                              x="16"
                              y="21.5"
                              fill="var(--capColor)"
                              fontFamily="Arial"
                              fontWeight="700"
                              fontSize="15"
                              textAnchor="middle"
                            >
                              C#
                            </text>
                          </svg>
                        </span>
                      </span>
                    </button>
                    <button
                      className="switch graphite"
                      aria-pressed="false"
                      aria-label=".NET"
                      aria-controls="sk-example"
                    >
                      <span className="key-base">
                        <span className="key-face">
                          <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                            <text
                              x="16"
                              y="21"
                              fontFamily="Arial"
                              fontSize="13"
                              letterSpacing="-.8"
                              fontWeight="700"
                              textAnchor="middle"
                            >
                              .NET
                            </text>
                          </svg>
                        </span>
                      </span>
                    </button>
                    <button
                      className="switch graphite"
                      aria-pressed="false"
                      aria-label="Node.js"
                      aria-controls="sk-example"
                    >
                      <span className="key-base">
                        <span className="key-face">
                          <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                            <path
                              d="M16 2L28 9v14l-12 7-12-7V9Z"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            />
                            <text
                              x="16"
                              y="21"
                              fontFamily="Arial"
                              fontWeight="700"
                              fontSize="13"
                              textAnchor="middle"
                            >
                              JS
                            </text>
                          </svg>
                        </span>
                      </span>
                    </button>
                    <button
                      className="switch graphite"
                      aria-pressed="false"
                      aria-label="PHP"
                      aria-controls="sk-example"
                    >
                      <span className="key-base">
                        <span className="key-face">
                          <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                            <ellipse
                              cx="16"
                              cy="16"
                              rx="15"
                              ry="8.5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.4"
                            />
                            <text
                              fontFamily="Arial"
                              fontStyle="italic"
                              fontWeight="800"
                              fontSize="13.3"
                              textAnchor="middle"
                              x="16"
                              y="19"
                            >
                              php
                            </text>
                          </svg>
                        </span>
                      </span>
                    </button>
                    <button
                      className="switch ivory"
                      aria-pressed="false"
                      aria-label="Flutter"
                      aria-controls="sk-example"
                    >
                      <span className="key-base">
                        <span className="key-face">
                          <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                            <path d="M4 17L19 2H28L8.5 21.5ZM10 23L19 14H28L14.5 27.5Z" />
                            <path d="M10 23l4.5-4.5L26 30h-9Z" opacity=".68" />
                          </svg>
                        </span>
                      </span>
                    </button>
                    <button
                      className="switch ivory"
                      aria-pressed="false"
                      aria-label="Dart"
                      aria-controls="sk-example"
                    >
                      <span className="key-base">
                        <span className="key-face">
                          <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                            <path d="M3 10l7-7H20L30 13v11l-5 5H14L3 19Z" opacity=".57" />
                            <path d="M3 10l12 1 11 11 1 6-11-2Z" />
                            <path d="M10 3l11 9v6L6 7zM4 14l10 12-10-6z" />
                          </svg>
                        </span>
                      </span>
                    </button>
                    <button
                      className="switch graphite"
                      aria-pressed="false"
                      aria-label="Java"
                      aria-controls="sk-example"
                    >
                      <span className="key-base">
                        <span className="key-face">
                          <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                            <g
                              fill="none"
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeWidth="1.5"
                            >
                              <path d="M19 1c1 5-13 6-3 14M23 6c-7 3-7 5-4 9M13 15c-19 3 4 6 9 2M24 15q8 0 0 6M10 20q-4 4 10 2M12 24q-3 3 7 1M8 25q-13 5 17 3l3-1M12 31q11 0 13-2" />
                            </g>
                          </svg>
                        </span>
                      </span>
                    </button>
                    <button
                      className="switch graphite"
                      aria-pressed="false"
                      aria-label="OOP"
                      aria-controls="sk-example"
                    >
                      <span className="key-base">
                        <span className="key-face">
                          <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                            <g
                              stroke="currentColor"
                              strokeWidth="1.9"
                              strokeLinejoin="round"
                              fill="none"
                            >
                              <path d="M16 2l12 7v14l-12 7-12-7V9ZM4 9l12 7 12-7M16 16v14M10 6l12 7v6" />
                            </g>
                          </svg>
                        </span>
                      </span>
                    </button>
                    <button
                      className="switch ivory"
                      aria-pressed="false"
                      aria-label="Python"
                      aria-controls="sk-example"
                    >
                      <span className="key-base">
                        <span className="key-face">
                          <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                            <path
                              id="sk-snake"
                              d="M15 2q-6 0-6 3v4h7v1H6q-5 0-5 7 0 5 5 5h2v-2q0-5 5-5h6q4 0 4-4V6q0-4-8-4Z"
                            />
                            <use href="#sk-snake" opacity=".68" transform="rotate(180 16 16)" />
                            <g fill="var(--capColor)">
                              <circle cx="12.5" cy="5.8" r="1.35" />
                              <circle cx="19.5" cy="26.2" r="1.35" />
                            </g>
                          </svg>
                        </span>
                      </span>
                    </button>
                    <button
                      className="switch ivory"
                      aria-pressed="false"
                      aria-label="MySQL"
                      aria-controls="sk-example"
                    >
                      <span className="key-base">
                        <span className="key-face">
                          <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                            <ellipse cx="16" cy="7" rx="11" ry="4" />
                            <path d="M5 10Q16 16 27 10v5Q16 22 5 15zM5 17Q16 24 27 17v5Q16 29 5 22zM5 24Q16 31 27 24v2Q16 33 5 26z" />
                          </svg>
                        </span>
                      </span>
                    </button>
                    <button
                      className="switch graphite"
                      aria-pressed="false"
                      aria-label="SQL Server"
                      aria-controls="sk-example"
                    >
                      <span className="key-base">
                        <span className="key-face">
                          <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                            <g fill="none" stroke="currentColor" strokeWidth="1.35">
                              <path d="M5 3Q32 8 7 30Q15 24 29 23Q8 17 5 3ZM5 3L19 12 11 15 17 18 7 30 24 21 14 23 11 15 18 9 8 10 11 5 11 15 20 21 16 25 17 18 19 12 8 10" />
                            </g>
                          </svg>
                        </span>
                      </span>
                    </button>
                    <button
                      className="switch graphite"
                      aria-pressed="false"
                      aria-label="Networking"
                      aria-controls="sk-example"
                    >
                      <span className="key-base">
                        <span className="key-face">
                          <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                            <g
                              stroke="currentColor"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              fill="none"
                            >
                              <rect x="11" y="3" width="10" height="8" rx="1" />
                              <rect x="2" y="21" width="10" height="8" rx="1" />
                              <rect x="20" y="21" width="10" height="8" rx="1" />
                              <path d="M16 11v5H7v5m9-5h9v5" />
                            </g>
                          </svg>
                        </span>
                      </span>
                    </button>
                  </div>
                  <div className="sk-etch" aria-hidden="true">
                    <i></i>
                    <span>K &nbsp; / &nbsp; 16</span>
                    <b></b>
                    <i></i>
                  </div>
                </div>
              </div>
            </div>
            <div id="sk-example" aria-live="off" aria-atomic="true">
              <span className="use-label"></span>
              <button className="proof">
                <span></span>
                <Arrow direction="right" />
              </button>
            </div>
          </div>
          <div className="sk-rows" role="group" aria-label="Skill categories">
            <button className="sk-row" aria-pressed="true" aria-controls="sk-example">
              <span className="sk-index">01</span>
              <span className="sk-copy">
                <strong>Frontend</strong>
                <span className="tool-line">
                  <span>React</span> · <span>JavaScript</span> · <span>Vite</span> ·{" "}
                  <span>Tailwind CSS</span>
                </span>
              </span>
              <Arrow direction="right" />
            </button>
            <button className="sk-row" aria-pressed="false" aria-controls="sk-example">
              <span className="sk-index">02</span>
              <span className="sk-copy">
                <strong>Backend</strong>
                <span className="tool-line">
                  <span>C#</span> · <span>.NET</span> · <span>Node.js</span> · <span>PHP</span>
                </span>
              </span>
              <Arrow direction="right" />
            </button>
            <button className="sk-row" aria-pressed="false" aria-controls="sk-example">
              <span className="sk-index">03</span>
              <span className="sk-copy">
                <strong>Mobile &amp; desktop</strong>
                <span className="tool-line">
                  <span>Flutter</span> · <span>Dart</span> · <span>Java</span> · <span>OOP</span>
                </span>
              </span>
              <Arrow direction="right" />
            </button>
            <button className="sk-row" aria-pressed="false" aria-controls="sk-example">
              <span className="sk-index">04</span>
              <span className="sk-copy">
                <strong>Data &amp; systems</strong>
                <span className="tool-line">
                  <span>Python</span> · <span>MySQL</span> · <span>SQL Server</span> ·{" "}
                  <span>Networking</span>
                </span>
              </span>
              <Arrow direction="right" />
            </button>
            <details className="sk-more">
              <summary>More skills</summary>
              <p>
                Responsive design · Express · FastAPI · API integration · State management basics ·
                Database design · Data structures &amp; algorithms · Software engineering
              </p>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
