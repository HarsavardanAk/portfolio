// src/components/About.jsx
import { useState } from "react";
import resume from "../data/resume";
import profileImage from "../assets/profile.jpg";
import "./About.css";
import "./AboutOverrides.css";
import "./AboutHeading.css";

export default function About() {
  const [isUnmasked, setIsUnmasked] = useState(false);
  const highlights = [
    { icon: "↗", label: "App Publishing", value: "Google Play & App Store" },
    { icon: "📱", label: "Flutter Development", value: "Mobile & Desktop Apps" },
    { icon: "⚙️", label: "State Management", value: "GetX • BLoC • Provider" },
    { icon: "🔗", label: "API & ERP", value: "REST APIs • NetSuite" },
    { icon: "☁️", label: "Backend Services", value: "Firebase Integration" },
  ];

  return (
    <section id="about" className="about section">
      <div className="section__inner">
        <div className="about__grid">
          <div className="about__left">
            <p className="section-label">Spider Profile</p>
            <h2 className="section-title">Your Friendly Neighborhood<br /><em>Flutter Developer</em></h2>
            <p className="about__text">
              By day, I’m a Mobile Application Developer at Absol. Behind the mask,
              I build scalable mobile and web applications integrated with NetSuite ERP,
              turning complex business missions into secure, high-performance digital
              experiences.
              <br /><br />
              From AI-powered platforms and POS systems to HRMS solutions, I weave
              clean architecture, intuitive interfaces, and reliable API integrations
              into every project. With 99.5% platform uptime and strong AES-256 and
              SSL/TLS security standards, every solution is built to protect the city
              and scale with the mission.
            </p>
            <div className="about__links">
              <a href={resume.linkedinUrl} target="_blank" rel="noreferrer" className="about__link">LinkedIn</a>
              <a href={`mailto:${resume.email}`} className="about__link">{resume.email}</a>
            </div>
            <div className={`about__mask-reveal ${isUnmasked ? "is-unmasked" : ""}`}>
              <button type="button" className="about__mask" onClick={() => setIsUnmasked(!isUnmasked)} aria-label={isUnmasked ? "Mask profile" : "Reveal profile"}>
                <img src={profileImage} alt="Harsa Vardan" className="about__profile-image" />
                <img src="/spiderman.png" alt="Spider-Man mask" className="about__spiderman-mask" />
              </button>
              <div className="about__mask-copy">
                <h3>{isUnmasked ? "The Person Behind the Work" : "Who's Under the Mask?"}</h3>
                {!isUnmasked && <p>Click the mask to find out.</p>}
              </div>
              <button type="button" className="about__mask-action" onClick={() => setIsUnmasked(!isUnmasked)}>{isUnmasked ? "Mask Again" : "Unmask"}</button>
            </div>
          </div>
          <div className="about__right">
            <div className="about__highlights">
              {highlights.map((h, i) => <div key={i} className="about__highlight-card"><span className="about__highlight-icon">{h.icon}</span><div><div className="about__highlight-value">{h.value}</div><div className="about__highlight-label">{h.label}</div></div></div>)}
            </div>
            <div className="about__lang-box"><p className="about__lang-title">Languages</p><div className="about__lang-list">{resume.languages.map((l, i) => <span key={i} className="tag">{l}</span>)}</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
