import Arrow from "./Arrow";
import { personal } from "../data";
import Envelope from "../art/Envelope";
import useScene from "../motion/useScene";
import contact from "../motion/contact";
import Composer from "./Composer";
export default function Contact() {
  const section = useScene(contact);
  return (
    <section ref={section} id="contact">
      <div className="viewport">
        <div className="band contact">
          <div className="contact-top">
            <div className="cap">06 / Contact</div>
            <div className="meta">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                stroke="currentColor"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.65"
                aria-hidden="true"
              >
                <path d="M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2q-9 10 0 20q9-10 0-20" />
              </svg>{" "}
              Dhaka, BD <time></time>
            </div>
          </div>
          <div className="mail-grid">
            <h2>
              Get in
              <br />
              <i>touch</i>
              <span>.</span>
            </h2>
            <div className="channels">
              <div className="address">
                <span className="my-address">{personal.email}</span>
                <button className="copy-address" aria-label="Copy email address">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.65"
                    aria-hidden="true"
                  >
                    <path d="M9 9h12v12H9zM15 6V3H3v12h3" />
                  </svg>
                </button>
                <span className="copy-feedback" role="status"></span>
              </div>
              <div className="write-row">
                <button
                  aria-controls="rt-letter"
                  aria-expanded="false"
                  className="begin-mail action"
                >
                  <span>Write a message</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.65"
                    aria-hidden="true"
                  >
                    <path d="M3 11L21 3 14 21 10 14 3 11ZM10 14L21 3" />
                  </svg>
                </button>
                <a href={personal.social.whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp <Arrow />
                </a>
              </div>
            </div>
            <div className="letterspace">
              <button
                type="button"
                className="post-button"
                aria-label="Open the contact form"
                aria-controls="rt-letter"
              >
                <Envelope />
              </button>
              <Composer />
            </div>
          </div>
          <footer className="contact-end">
            <div className="links">
              <a href={personal.social.github} target="_blank" rel="noopener noreferrer">
                GitHub <Arrow />
              </a>
              <a href={personal.social.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <Arrow />
              </a>
              <a href={personal.social.resume} target="_blank" rel="noopener noreferrer">
                Resume <Arrow />
              </a>
            </div>

            <a href="#home" className="to-top">
              Back to top <Arrow direction="up" />
            </a>
            <div className="credits">
              © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {personal.name}
            </div>
          </footer>
        </div>
      </div>
    </section>
  );
}
