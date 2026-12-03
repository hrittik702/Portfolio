import { useEffect } from "react";
import Navigation from "./Navigation.jsx";
import Projects from "./Projects.jsx";
import { Hero, About, Education, Contact } from "./Sections.jsx";

export default function App() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) {
            target.classList.add("entered");
            observer.unobserve(target);
          }
        }
      },
      { threshold: 0.12 },
    );
    document
      .querySelectorAll(".project-card, .tool-group, .timeline-item")
      .forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip" href="#projects">
        Skip to work
      </a>
      <Navigation />
      <main>
        <Hero />
        <Projects />
        <About />
        <Education />
      </main>
      <Contact />
    </>
  );
}
