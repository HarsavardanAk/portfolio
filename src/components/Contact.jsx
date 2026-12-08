// src/components/Contact.jsx
import resume from "../data/resume";
import "./Contact.css";
import { useRef, useState, useEffect } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const form = useRef();
  const [formMessage, setFormMessage] = useState(null);

useEffect(() => {
  emailjs.init("0vfRq1RVOMhKO_NhK");
}, []);

useEffect(() => {
  if (!formMessage) return undefined;

  const dismissTimer = setTimeout(() => {
    setFormMessage(null);
  }, 5000);

  return () => clearTimeout(dismissTimer);
}, [formMessage]);

const sendEmail = (e) => {
  e.preventDefault();

  emailjs
    .sendForm(
      "service_zm6eqcu",
      "template_o2tpso8",
      form.current
    )
    .then(() => {
      setFormMessage({
        type: "success",
        text: "Web delivered! I'll get back to you soon.",
      });
      form.current.reset();
    })
    .catch((error) => {
      console.log(error);
      setFormMessage({
        type: "error",
        text: "The web snapped. Please try again.",
      });
    });
};
  const items = [
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 4l-10 9L2 4"/>
        </svg>
      ),
      label: "Email",
      value: resume.email,
      href: `mailto:${resume.email}`,
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.63A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
        </svg>
      ),
      label: "Phone",
      value: resume.phone,
      href: `tel:${resume.phone}`,
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>
        </svg>
      ),
      label: "LinkedIn",
      value: resume.linkedin,
      href: resume.linkedinUrl,
    },        
    {
      icon: <span style={{ fontSize: "1.2rem" }}>📍</span>,
      label: "Location",
      value: resume.location,
      href: null,
    },
  ];

  return (
    <section id="contact" className="contact section section--alt">
      <div className="section__inner">
        <div className="contact__grid">
        <div className="contact__left">
  <p className="section-label">SPIDER-SIGNAL</p>

  <h2 className="section-title">
    Your Friendly Neighborhood <br />
    
  </h2>

  <p className="contact__text">
    Welcome to my web. I build high-performance mobile and desktop apps with
    clean architecture, intuitive experiences, and seamless API integrations,
    and I keep every project tightly woven.
  </p>

  <p className="contact__text">
    Got a bug that needs squashing, a project that needs a hero, or an
    opportunity to discuss? Fill in the form and my spider-sense will let me
    know. I'll reply as soon as possible.
  </p>

  <div className="contact__availability">
    <span className="contact__status"></span>
    <span>Spider-sense online for new opportunities & freelance projects</span>
  </div>
</div>

       <div className="contact__right">

<form
    ref={form}
    onSubmit={sendEmail}
    className="contact__form"
>

{formMessage && (
  <div
    className={`contact__alert contact__alert--${formMessage.type}`}
    role="alert"
  >
    <span className="contact__alert-icon" aria-hidden="true">
      {formMessage.type === "success" ? "✓" : "!"}
    </span>
    <span className="contact__alert-text">{formMessage.text}</span>
    <button
      type="button"
      className="contact__alert-close"
      aria-label="Dismiss message"
      onClick={() => setFormMessage(null)}
    >
      ×
    </button>
  </div>
)}

<div className="form__group">
<input
type="text"
name="user_name"
placeholder="Your name (secret identity)"
required
/>
</div>

<div className="form__group">
<input
type="email"
name="user_email"
placeholder="Your Email"
required
/>
</div>

<div className="form__group">
<input
type="text"
name="subject"
placeholder="Subject"
required
/>
</div>

<div className="form__group">
<textarea
name="message"
rows="6"
placeholder="What's the mission?"
required
/>
</div>

<button
type="submit"
className="btn btn--primary contact__cta"
>
SHOOT A WEB →
</button>

</form>

</div>
        </div>
      </div>
    </section>
  );
}
