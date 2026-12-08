import { useState } from "react";
import "./Certifications.css";

const certifications = [
  { name: "Figma Essential Training", issuer: "LinkedIn Learning", file: "/certifications/Certificate Of Figma Essential Training.pdf" },
  { name: "Angular Essential Training", issuer: "LinkedIn Learning", file: "/certifications/CertificateOfCompletion_Angular Essential Training.pdf" },
  { name: "Build with AI: Create Agents with the OpenAI Agents SDK", issuer: "LinkedIn Learning", file: "/certifications/CertificateOfCompletion_Build with AI Create Agents with the OpenAI Agents SDK.pdf" },
  { name: "Everyday AI Concepts", issuer: "LinkedIn Learning", file: "/certifications/CertificateOfCompletion_Everyday AI Concepts.pdf" },
  { name: "Flutter Essential Training: Build for Multiple Platforms", issuer: "LinkedIn Learning", file: "/certifications/CertificateOfCompletion_Flutter Essential Training Build for Multiple Platforms.pdf" },
  { name: "Fundamentals of Agentic AI: Business Implications and Ethical Insights", issuer: "LinkedIn Learning", file: "/certifications/CertificateOfCompletion_Fundamentals of Agentic AI Business Implications and Ethical Insights.pdf" },
  { name: "Introduction to NLP and LLMs: Principles and Practical Applications", issuer: "LinkedIn Learning", file: "/certifications/CertificateOfCompletion_Introduction to NLP and LLMs Principles and Practical Applications.pdf" },
  { name: "What Is Generative AI?", issuer: "LinkedIn Learning", file: "/certifications/CertificateOfCompletion_What Is Generative AI.pdf" },
  { name: "AI Foundation", issuer: "Oracle", file: "/certifications/Oracle Certificate on AI Foundation.pdf" },
];

export default function Certifications() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="certifications" className="certifications section">
      <div className="section__inner">
        <div className="certifications__intro">
          <p className="section-label">Spider Credentials</p>
          <h2 className="section-title">Certifications</h2>
          <p className="certifications__lead">A collection of certifications supporting my work across design, Flutter development, web technologies, and AI.</p>
        </div>

        <div className="certifications__grid">
          {certifications.map((certificate, index) => (
            <article className="certification-card" key={certificate.file}>
              <iframe
                className="certification-card__document"
                src={`${encodeURI(certificate.file)}#toolbar=0&navpanes=0&view=FitH`}
                title=""
                aria-hidden="true"
              />
              <div className="certification-card__veil" aria-hidden="true" />
              <div className="certification-card__number">{String(index + 1).padStart(2, "0")}</div>
              <div className="certification-card__icon">✦</div>
              <div className="certification-card__body">
                <p className="certification-card__issuer">{certificate.issuer}</p>
                <h3>{certificate.name}</h3>
                <div className="certification-card__footer">
                  <span>Certificate</span>
                  <button type="button" onClick={() => setSelected(certificate)}>Preview</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <div className="certification-modal" role="dialog" aria-modal="true" aria-label={`${selected.name} preview`} onClick={() => setSelected(null)}>
          <div className="certification-modal__content" onClick={(event) => event.stopPropagation()}>
            <div className="certification-modal__header">
              <div>
                <span>{selected.issuer}</span>
                <h3>{selected.name}</h3>
              </div>
              <div className="certification-modal__actions">
                <a href={encodeURI(selected.file)} target="_blank" rel="noreferrer">Open PDF</a>
                <a href={encodeURI(selected.file)} download>Download</a>
                <button type="button" onClick={() => setSelected(null)} aria-label="Close certificate preview">×</button>
              </div>
            </div>
            <iframe className="certification-modal__document" src={`${encodeURI(selected.file)}#toolbar=0&navpanes=0`} title={selected.name} />
          </div>
        </div>
      )}
    </section>
  );
}
