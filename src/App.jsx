// src/App.jsx
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import ResumeSection from "./components/ResumeSection";
import Footer from "./components/Footer";
import "./App.css";
import "./spacing.css";
import "./cursor.css";

export default function App() {
  useEffect(() => {
    const moveCursorGlow = (event) => {
      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
    };

    window.addEventListener("pointermove", moveCursorGlow, { passive: true });
    return () => window.removeEventListener("pointermove", moveCursorGlow);
  }, []);

  return (
    <div className="app">
      <img className="custom-cursor" src="/spider_cursor.jpeg" alt="" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Certifications />
        <Contact />
        <ResumeSection />
      </main>
      <Footer />
    </div>
  );
}
