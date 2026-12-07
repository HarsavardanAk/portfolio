// src/components/Skills.jsx
import resume from "../data/resume";
import "./Skills.css";
import "./SkillsOverrides.css";
import { useState } from "react";

export default function Skills() {
  const [flippedIndex, setFlippedIndex] = useState(null);

  return (
    <section id="skills" className="skills section section--alt">
      <div className="section__inner">
        <p className="section-label">Expertise</p>
        <h2 className="section-title">SPIDER-SENSE (SKILLS)</h2>
        <p className="skills__intro">
          A full-stack toolkit built around enterprise mobile development, ERP integration, and secure application architecture.
        </p>

        <div className="skills__grid">
          {resume.skills.map((group, i) => (
            <div
              key={i}
              className={`skill-group${flippedIndex === i ? " is-flipped" : ""}`}
              tabIndex="0"
              role="button"
              aria-pressed={flippedIndex === i}
              aria-label={`${flippedIndex === i ? "Hide" : "View"} ${group.category} skills`}
              onClick={() => setFlippedIndex(flippedIndex === i ? null : i)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setFlippedIndex(flippedIndex === i ? null : i);
                }
              }}
            >
              <div className="skill-group__inner">
                <div className="skill-group__face skill-group__face--front">
                  <span className="skill-group__icon">{group.icon}</span>
                  <h3 className={`skill-group__name ${group.category === "Mobile Development" ? "skill-group__name--mobile" : ""}`}>{group.category}</h3>
                  <span className="skill-group__hint">Hover to flip</span>
                </div>
                <div className="skill-group__face skill-group__face--back">
                  <div className="skill-group__header">
                    <span className="skill-group__icon">{group.icon}</span>
                    <h3 className="skill-group__name">{group.category}</h3>
                  </div>
                  <div className="skill-group__items">
                    {group.items.map((item, j) => (
                      <span key={j} className="skill-pill">{item}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
