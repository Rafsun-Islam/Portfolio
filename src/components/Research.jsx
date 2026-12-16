import Arrow from "./Arrow";
import { personal } from "../data";
import ReviewDiagram from "../art/ReviewDiagram";
import ThesisDiagram from "../art/ThesisDiagram";
import ReviewCover from "../art/ReviewCover";
import ThesisCover from "../art/ThesisCover";
import useScene from "../motion/useScene";
import library from "../motion/library";
export default function Research() {
  const section = useScene(library);
  return (
    <section ref={section} id="research" aria-label="Research">
      <div className="viewport">
        <div className="band research">
          <div className="library-head">
            <div>
              <div className="cap">04 / Academic work</div>
              <h2>
                Research <i>library</i>
              </h2>
            </div>
            <div className="profiles">
              <a href={personal.social.scholar} target="_blank" rel="noopener noreferrer">
                Google Scholar <Arrow />
              </a>
              <a href={personal.social.researchGate} target="_blank" rel="noopener noreferrer">
                ResearchGate <Arrow />
              </a>
            </div>
          </div>
          <div className="library-body">
            <div className="publications">
              <article className="pub">
                <h3>
                  <button className="pick-paper" aria-expanded="true" aria-controls="review-info">
                    <span className="pub-type">Review article &nbsp;·&nbsp; 20 Aug 2025</span>
                    <span className="pub-title">Advancements in Breast Cancer Detection</span>
                  </button>
                </h3>
                <div className="pub-info" id="review-info">
                  <p className="pub-sub">
                    A Review of Global Trends, Risk Factors, Imaging Modalities, Machine Learning,
                    and Deep Learning Approaches
                  </p>
                  <p className="credit">Co-author &nbsp;·&nbsp; BioMedInformatics 5(3), 46</p>
                  <div className="pub-actions">
                    <a
                      className="read-paper"
                      href="https://doi.org/10.3390/biomedinformatics5030046"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Read paper <Arrow />
                    </a>
                    <button className="doi-copy">
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.65"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <path d="M9 9h12v12H9zM15 6V3H3v12h3" />
                      </svg>
                      <span>Copy DOI</span>
                    </button>
                  </div>
                  <span className="doi-status" role="status"></span>
                </div>
              </article>
              <article className="pub">
                <h3>
                  <button className="pick-paper" aria-expanded="false" aria-controls="thesis-info">
                    <span className="pub-type">Undergraduate thesis &nbsp;·&nbsp; 2025</span>
                    <span className="pub-title">
                      Automated Radiology Report Generation using Deep Learning Methods
                    </span>
                  </button>
                </h3>
                <div className="pub-info" id="thesis-info" hidden>
                  <p className="pub-sub">
                    For my thesis, I built a prototype that generates draft radiology reports from
                    chest X-rays.
                  </p>
                  <p className="credit">B.Sc. in CSE &nbsp;·&nbsp; East West University</p>
                  <div className="pub-actions">
                    <button className="thesis-open">
                      Open thesis notes{" "}
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.65"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
            </div>
            <div className="shelf">
              <button
                type="button"
                className="volume"
                aria-label="Open review summary"
                aria-expanded="false"
              >
                <span className="edition edition-0">
                  <span className="book-shell">
                    <span className="book-ribbon"></span>
                    <span className="backboard"></span>
                    <span className="book-spine"></span>
                    <span className="page-ends"></span>
                    <span className="page-floor"></span>
                    <span className="leaf-right" id="res-text-0">
                      <span className="rs-index">01 &nbsp;/&nbsp; Review</span>
                      <span className="short-blurb">
                        We reviewed machine learning studies on breast cancer detection from 2022 to
                        2024.
                      </span>
                      <span className="short-blurb">
                        The datasets varied, making results hard to compare.
                      </span>
                    </span>
                    <span className="book-cover">
                      <span className="leaf-left">
                        <span className="rs-index">Medical imaging</span>
                        <ReviewDiagram />
                        <span className="plate-code">Fig. 01</span>
                      </span>
                      <span className="bookskin">
                        <span className="bookband">
                          <span>Review article</span>
                          <span>01</span>
                        </span>
                        <span className="bookname">
                          Advancements in
                          <br />
                          Breast Cancer
                          <br />
                          Detection
                        </span>
                        <ThesisDiagram />
                        <span className="book-bottom">BioMedInformatics</span>
                      </span>
                    </span>
                  </span>
                </span>
                <span className="edition edition-1" hidden>
                  <span className="book-shell">
                    <span className="book-ribbon"></span>
                    <span className="backboard"></span>
                    <span className="book-spine"></span>
                    <span className="page-ends"></span>
                    <span className="page-floor"></span>
                    <span className="leaf-right" id="res-text-1">
                      <span className="rs-index">02 &nbsp;/&nbsp; Thesis</span>
                      <span className="short-blurb">
                        How can a model turn a chest X-ray into a written report?
                      </span>
                      <span className="short-blurb">
                        My Streamlit app uses a fine-tuned CheXNet model to analyse the image.
                      </span>
                    </span>
                    <span className="book-cover">
                      <span className="leaf-left">
                        <span className="rs-index">Chest X-ray</span>
                        <ReviewCover />
                        <span className="plate-code">Fig. 02</span>
                      </span>
                      <span className="bookskin">
                        <span className="bookband">
                          <span>B.Sc. thesis</span>
                          <span>02</span>
                        </span>
                        <span className="bookname">
                          Automated
                          <br />
                          Radiology Report
                          <br />
                          Generation
                        </span>
                        <ThesisCover />
                        <span className="book-bottom">East West University</span>
                      </span>
                    </span>
                  </span>
                </span>
              </button>
              <div className="shelf-tools">
                <button className="library-cycle" aria-label="Switch between review and thesis">
                  <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M3 7H21M17 3L21 7 17 11M21 17H3M7 13L3 17 7 21" />
                  </svg>
                </button>
                <button className="open-caption">
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14" />
                  </svg>
                  <span>Open summary</span>
                </button>
                <button className="pause-library" aria-label="Pause book animation"></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
