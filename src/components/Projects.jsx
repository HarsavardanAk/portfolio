// src/components/Projects.jsx
import { useState } from "react";
import resume from "../data/resume";
import "./Projects.css";
import "./ProjectsNotice.css";
import "./ProjectsNoticeColor.css";

const categories = ["All", "Enterprise", "Full-Stack", "Mobile App"];

export default function Projects() {
  const [active, setActive] = useState("All");
  const [expanded, setExpanded] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewProject, setPreviewProject] = useState(null);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const filtered = active === "All"
    ? resume.projects
    : resume.projects.filter(p => p.categories?.includes(active) || p.category === active);

  return (
    <section id="projects" className="projects section">
      <div className="section__inner">
        <p className="section-label">Work</p>
        <h2 className="section-title">Missions (Projects)</h2>

        <div className="projects__filters">
          {categories.map(c => (
            <button
              key={c}
              className={`projects__filter ${active === c ? "active" : ""}`}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="projects__grid">
          {filtered.map((project) => (
            <div
              key={project.id}
              className={`project-card ${expanded === project.id ? "project-card--expanded" : ""}`}
              style={{ "--card-accent": project.color }}
            >
              <div className="project-card__top">
                <div className="project-card__header">
                  <span className="project-card__category">{project.category}</span>
                  <span className="project-card__period">{project.period}</span>
                </div>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__subtitle">{project.subtitle}</p>
                <p className="project-card__desc">{project.description}</p>
              </div>

              <div className="project-card__tags">
                {project.tags.map((t, i) => (
                  <span key={i} className="tag">{t}</span>
                ))}
              </div>

              {expanded === project.id && (
                <>
                  {false && project.images?.length > 0 && (
                    <div className="project-gallery" aria-label={`${project.title} screenshots`}>
                      <div className="project-gallery__heading">
                        <span>Project preview</span>
                        <span className="project-gallery__count">{project.images.length} screens</span>
                      </div>
                      <div className="project-gallery__carousel">
                        <button
                          className="project-gallery__arrow project-gallery__arrow--prev"
                          type="button"
                          onClick={() => setGalleryIndex((galleryIndex - 1 + project.images.length) % project.images.length)}
                          aria-label="Previous screenshot"
                        >
                          ‹
                        </button>
                        <button
                          className="project-gallery__image"
                          type="button"
                          onClick={() => setSelectedImage({ ...project.images[galleryIndex], title: project.title })}
                          aria-label={`View ${project.images[galleryIndex].alt}`}
                        >
                          <img src={project.images[galleryIndex].src} alt={project.images[galleryIndex].alt} />
                          <span className="project-gallery__zoom">View full screen</span>
                        </button>
                        <button
                          className="project-gallery__arrow project-gallery__arrow--next"
                          type="button"
                          onClick={() => setGalleryIndex((galleryIndex + 1) % project.images.length)}
                          aria-label="Next screenshot"
                        >
                          ›
                        </button>
                      </div>
                      <div className="project-gallery__dots" aria-label="Choose screenshot">
                        {project.images.map((image, i) => (
                          <button
                            key={image.src}
                            className={`project-gallery__dot ${i === galleryIndex ? "project-gallery__dot--active" : ""}`}
                            type="button"
                            onClick={() => setGalleryIndex(i)}
                            aria-label={`Show screenshot ${i + 1}`}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                <ul className="project-card__bullets">
                  {project.bullets.map((b, i) => (
                    <li key={i} className="project-card__bullet">
                      <span className="project-card__bullet-icon">▸</span>
                      {b}
                    </li>
                  ))}
                </ul>
                </>
              )}

              <div className="project-card__footer">
                <span className="project-card__company">@ {project.company}</span>
                <div className="project-card__actions">
                  {project.images?.length > 0 && (
                    <button
                      className="project-card__preview"
                      type="button"
                      onClick={() => {
                        setGalleryIndex(0);
                        setPreviewProject(project);
                        setSelectedImage({ ...project.images[0], title: project.title });
                      }}
                    >
                      Preview
                    </button>
                  )}
                <button
                  className="project-card__toggle"
                  onClick={() => setExpanded(expanded === project.id ? null : project.id)}
                >
                  {expanded === project.id ? "Show Less ↑" : "Details ↓"}
                </button>
                </div>
              </div>

              <div className="project-card__glow" />
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          className="project-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedImage.title} screenshot preview`}
          onClick={() => setSelectedImage(null)}
        >
          <div className="project-lightbox__content" onClick={(event) => event.stopPropagation()}>
            <button
              className="project-lightbox__close"
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close screenshot preview"
            >
              ×
            </button>
            {previewProject && (
              <div className="project-lightbox__carousel">
                <button
                  className="project-lightbox__arrow project-lightbox__arrow--prev"
                  type="button"
                  onClick={() => {
                    const nextIndex = (galleryIndex - 1 + previewProject.images.length) % previewProject.images.length;
                    setGalleryIndex(nextIndex);
                    setSelectedImage({ ...previewProject.images[nextIndex], title: previewProject.title });
                  }}
                  aria-label="Previous screenshot"
                >
                  ‹
                </button>
                <img src={selectedImage.src} alt={selectedImage.alt} />
                <button
                  className="project-lightbox__arrow project-lightbox__arrow--next"
                  type="button"
                  onClick={() => {
                    const nextIndex = (galleryIndex + 1) % previewProject.images.length;
                    setGalleryIndex(nextIndex);
                    setSelectedImage({ ...previewProject.images[nextIndex], title: previewProject.title });
                  }}
                  aria-label="Next screenshot"
                >
                  ›
                </button>
              </div>
            )}
            {previewProject && (
              <div className="project-lightbox__dots">
                {previewProject.images.map((image, i) => (
                  <button
                    key={image.src}
                    className={`project-gallery__dot ${i === galleryIndex ? "project-gallery__dot--active" : ""}`}
                    type="button"
                    onClick={() => {
                      setGalleryIndex(i);
                      setSelectedImage({ ...image, title: previewProject.title });
                    }}
                    aria-label={`Show screenshot ${i + 1}`}
                  />
                ))}
              </div>
            )}
            <p>{selectedImage.alt}</p>
          </div>
        </div>
      )}
    </section>
  );
}
