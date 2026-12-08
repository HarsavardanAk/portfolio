import { useState } from "react";
import resume from "../data/resume";
import "./ResumeSection.css";

const resumeFile = "/AK_Harsa_Vardan.pdf";

export default function ResumeSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="resume" className="resume-section">
      <div className="resume-section__web" aria-hidden="true" />

      <div className="resume-section__intro">
        <span className="resume-section__eyebrow">SPIDER DOSSIER · PROFESSIONAL PROFILE</span>
        <h2>Access the <em>Spider Dossier</em></h2>
        <p>Explore the complete mission file, review my technical strengths, or download a copy for your records.</p>
        <div className="resume-section__actions">
          <button type="button" className="resume-section__button" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? "Close preview" : "View resume"}
          </button>
          <a className="resume-section__button resume-section__button--light" href={resumeFile} target="_blank" rel="noreferrer">
            Open PDF <span aria-hidden="true">↗</span>
          </a>
          <a className="resume-section__button resume-section__button--light" href={resumeFile} download="AK_Harsa_Vardan.pdf">
            Download PDF <span aria-hidden="true">↘</span>
          </a>
        </div>
      </div>

      {isOpen && (
        <article className="resume-preview" aria-label="Resume preview">
          <div className="resume-preview__header">
            <div>
              <span className="resume-preview__kicker">ENGINEERING DOSSIER</span>
              <h3>{resume.name}</h3>
              <p>{resume.title} · {resume.location}</p>
            </div>
            <a href={resumeFile} target="_blank" rel="noreferrer" className="resume-preview__open">Open PDF ↗</a>
          </div>
          <div className="resume-preview__grid">
            <div>
              <span className="resume-preview__label">Profile</span>
              <p className="resume-preview__summary">{resume.summary}</p>
              <span className="resume-preview__label">Experience</span>
              {resume.experience.map((item) => (
                <div className="resume-preview__item" key={item.id}>
                  <strong>{item.role}</strong>
                  <small>{item.company} · {item.period}</small>
                </div>
              ))}
            </div>
            <aside>
              <span className="resume-preview__label">Contact</span>
              <p>{resume.email}</p><p>{resume.phone}</p><p>{resume.linkedin}</p>
              <span className="resume-preview__label">Education</span>
              {resume.education.map((item) => <p key={item.degree}><strong>{item.degree}</strong><br />{item.institution}</p>)}
            </aside>
          </div>
        </article>
      )}
    </section>
  );
}
