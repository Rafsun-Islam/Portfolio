import { useLayoutEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Research from "./components/Research";
import About from "./components/About";
import Contact from "./components/Contact";

export default function App() {
  useLayoutEffect(() => {
    // Keep existing links to the former projects page and section anchors working.
    const id =
      location.hash.slice(1) || (/^\/projects\/?$/.test(location.pathname) ? "projects" : "");
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <div className="portfolio">
      <a href="#home" className="skip">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Research />
        <About />
        <Contact />
      </main>
    </div>
  );
}
