import { useEffect, useState } from "react";
import {
  ArrowRight,
  Code2,
  Coffee,
  Cpu,
  Database,
  Download,
  ExternalLink,
  Image,
  Layout,
  Mail,
  MapPin,
  Menu,
  Phone,
  Wrench,
  X,
} from "lucide-react";
import { portfolioData } from "./data/portfolioData";

const skillIcons = {
  coffee: Coffee,
  database: Database,
  layout: Layout,
  wrench: Wrench,
  cpu: Cpu,
};

function GitHubIcon({ size = 14, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function ProjectDeviceMockup({ project, index }) {
  const variant = index % 3;
  const barHeights = [34, 58, 42, 76, 62, 92];

  if (variant === 0) {
    return (
      <div className="device-frame device-frame--dark">
        <div className="device-bar">
          <span>{project.title}</span>
          <span>JAVA · SPRING BOOT</span>
        </div>
        <div className="device-metric">{project.category}</div>
        <div className="device-sub">{project.tech.slice(0, 4).join(" · ")}</div>
        <div className="device-chart" aria-hidden="true">
          {barHeights.map((h, i) => (
            <span key={i} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    );
  }

  if (variant === 1) {
    return (
      <div className="device-frame device-frame--light">
        <div className="device-bar">
          <span>{project.title}</span>
          <span>60 FPS CANVAS</span>
        </div>
        <div className="device-metric" style={{ fontSize: "0.95rem", lineHeight: 1.25 }}>
          {project.category}
        </div>
        <div className="device-sub">{project.tech.slice(0, 4).join(" · ")}</div>
        <div className="device-chart" aria-hidden="true">
          {[48, 72, 54, 88, 66, 78].map((h, i) => (
            <span key={i} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="device-frame device-frame--phone">
      <div className="device-bar">
        <span>{project.title}</span>
        <span>APP</span>
      </div>
      <div className="device-metric" style={{ fontSize: "0.92rem", marginTop: "6px" }}>
        {project.category}
      </div>
      <div className="device-sub">{project.tech.slice(0, 3).join(" · ")}</div>
      <div className="device-chart" aria-hidden="true">
        {[40, 62, 74, 52, 86, 94].map((h, i) => (
          <span key={i} style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showScreenshots, setShowScreenshots] = useState(false);
  const [activeScreenshot, setActiveScreenshot] = useState(0);

  const openProjectModal = (project) => {
    setSelectedProject(project);
    setShowScreenshots(false);
    setActiveScreenshot(0);
  };

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const { header, hero, projects, skills, impact, internships, educationAndCerts, contact } =
    portfolioData;

  const visibleProjects = showAllProjects ? projects.items : projects.items.slice(0, 3);

  return (
    <div className="portfolio-app">
      {/* Minimal 1-row Editorial Header */}
      <header className="site-header">
        <div className="container">
          <div className="header-top">
            <div className="header-tagline">
              <div>{header.taglineTop}</div>
              <div>{header.taglineBottom}</div>
            </div>

            <a href="#top" className="monogram" aria-label="Akilan A Home">
              <span className="monogram-left">{header.monogramLeft}</span>
              <span className="monogram-slash" aria-hidden="true" />
              <span className="monogram-right">{header.monogramRight}</span>
            </a>

            <div className="header-right">
              <div className="header-actions">
                <a href={header.resumeUrl} download className="resume-pill">
                  <Download size={12} />
                  <span>Resume</span>
                </a>
                <button
                  type="button"
                  className="menu-toggle-btn"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-expanded={menuOpen}
                  aria-label="Toggle navigation menu"
                >
                  {menuOpen ? <X size={13} /> : <Menu size={13} />}
                  <span>Menu</span>
                </button>
              </div>
            </div>
          </div>

          {menuOpen && (
            <nav className="nav-drawer" aria-label="Primary navigation">
              {header.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="nav-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          )}
        </div>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="container">
            <div className="hero-grid">
              <div className="hero-content">
                <h1 className="hero-name">{hero.name}</h1>
                <p className="hero-role">{hero.role}</p>
                <p className="hero-summary">{hero.summary}</p>
                <div className="hero-line" />
              </div>

              <div className="hero-visual">
                {hero.photoUrl ? (
                  <img src={hero.photoUrl} alt={hero.photoAlt} className="hero-photo" />
                ) : (
                  <div className="hero-circle">
                    <div className="hero-photo-placeholder">
                      <div className="hero-photo-monogram">
                        {header.monogramLeft} / {header.monogramRight}
                      </div>
                      <div className="hero-photo-note">[ Photo Placeholder ]</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Selected Projects */}
        <section id="projects" className="projects-section">
          <div className="container">
            <div className="projects-layout">
              <div className="projects-sidebar">
                <div>
                  <h2 className="section-title">
                    SELECTED
                    <br />
                    PROJECTS
                  </h2>
                  <div className="accent-bar" />
                  <p className="projects-intro">{projects.intro}</p>
                </div>
                <button
                  type="button"
                  className="view-all-btn"
                  onClick={() => setShowAllProjects((prev) => !prev)}
                >
                  <span>
                    {showAllProjects
                      ? "SHOW TOP 3"
                      : `VIEW ALL PROJECTS (${projects.items.length})`}
                  </span>
                  <ArrowRight size={14} />
                </button>
              </div>

              <div className="projects-grid">
                {visibleProjects.map((project, idx) => (
                  <article key={project.number} className="project-card">
                    <div className="project-card-header">
                      <span className="project-number">{project.number}</span>
                      <div>
                        <h3 className="project-title">{project.title}</h3>
                        <p className="project-category">{project.category}</p>
                      </div>
                    </div>

                    <div className="accent-bar-sm" />

                    <div
                      className="project-preview"
                      style={project.previewStyle}
                      onClick={() => openProjectModal(project)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          openProjectModal(project);
                        }
                      }}
                      aria-label={`View details for ${project.title}`}
                    >
                      {project.imageUrl ? (
                        <img
                          src={project.imageUrl}
                          alt={`${project.title} preview`}
                          style={project.imageStyle}
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <ProjectDeviceMockup project={project} index={idx} />
                      )}
                    </div>

                    <div className="project-links">
                      <div className="project-link-group">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="link-text"
                          >
                            <GitHubIcon size={12} />
                            <span>GitHub</span>
                          </a>
                        ) : (
                          <span className="link-placeholder">[Add GitHub]</span>
                        )}

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="link-text"
                          >
                            <ExternalLink size={12} />
                            <span>Live</span>
                          </a>
                        ) : (
                          <span className="link-placeholder">[Add Demo]</span>
                        )}
                      </div>

                      <button
                        type="button"
                        className="details-btn"
                        onClick={() => openProjectModal(project)}
                      >
                        Details
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Skills & Toolkit + Snapshot */}
        <section id="skills" className="skills-impact-section">
          <div className="container">
            <div className="split-grid">
              <div>
                <h2 className="section-title">{skills.heading}</h2>
                <div className="accent-bar" />
                <div className="skill-rows">
                  {skills.groups.map((group) => {
                    const IconComponent = skillIcons[group.icon] || Code2;
                    return (
                      <div key={group.label} className="skill-row">
                        <IconComponent size={16} className="skill-icon" />
                        <span className="skill-label">{group.label}</span>
                        <div className="skill-track" aria-hidden="true">
                          <div className="skill-fill" style={{ width: "86%" }} />
                        </div>
                        <div className="skill-subitems">{group.items.join(" · ")}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="vertical-divider" aria-hidden="true" />

              <div>
                <h2 className="section-title">{impact.heading}</h2>
                <div className="accent-bar" />
                <div className="stats-grid">
                  {impact.stats.map((stat) => (
                    <div key={stat.label} className="stat-box">
                      <div className="stat-value">{stat.value}</div>
                      <div className="stat-label">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="quote-box">
                  <span className="quote-mark" aria-hidden="true">
                    &ldquo;
                  </span>
                  <div>
                    <p className="quote-text">{impact.quote.text}</p>
                    {impact.quote.author && (
                      <p className="quote-author">{impact.quote.author}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Internships */}
        <section id="experience" className="experience-section">
          <div className="container">
            <h2 className="section-title">{internships.heading}</h2>
            <div className="accent-bar" />
            <p className="projects-intro" style={{ maxWidth: "560px" }}>
              {internships.intro}
            </p>
            <div className="exp-grid">
              {internships.items.map((item) => (
                <article key={item.company} className="exp-card">
                  <h3 className="exp-company">{item.company}</h3>
                  <p className="exp-role">{item.role}</p>
                  <ul className="exp-list">
                    {item.highlights.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Certifications */}
        <section id="education" className="edu-section">
          <div className="container">
            <div className="split-grid">
              <div>
                <h2 className="section-title">{educationAndCerts.educationHeading}</h2>
                <div className="accent-bar" />
                {educationAndCerts.education.map((edu) => (
                  <div key={edu.degree} className="edu-item">
                    <h3 className="edu-degree">{edu.degree}</h3>
                    <p className="edu-meta">{edu.institution}</p>
                    <p className="edu-meta">
                      {edu.detail}
                      {edu.year ? ` · ${edu.year}` : ""}
                    </p>
                  </div>
                ))}
              </div>

              <div className="vertical-divider" aria-hidden="true" style={{ minHeight: "170px" }} />

              <div>
                <h2 className="section-title">{educationAndCerts.certsHeading}</h2>
                <div className="accent-bar" />
                <div className="cert-list">
                  {educationAndCerts.certifications.map((cert) => (
                    <div key={cert.title} className="cert-item">
                      <span className="cert-title">{cert.title}</span>
                      <span className="cert-issuer">{cert.issuer}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Let's Connect Footer */}
      <footer id="contact" className="contact-section">
        <div className="container">
          <div className="contact-grid">
            <div>
              <h2 className="section-title">
                LET&apos;S
                <br />
                CONNECT
              </h2>
              <div className="accent-bar" />
              <p className="contact-availability">{contact.availability}</p>
            </div>

            <div className="contact-vertical" aria-hidden="true" />

            <div className="contact-list">
              <div className="contact-row">
                <Mail size={18} className="contact-icon" />
                <div>
                  <div className="contact-label">EMAIL</div>
                  <div className="contact-value">
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </div>
                </div>
              </div>

              <div className="contact-row">
                <GitHubIcon size={18} className="contact-icon" />
                <div>
                  <div className="contact-label">GITHUB</div>
                  <div className="contact-value">
                    <a href={contact.github} target="_blank" rel="noreferrer">
                      {contact.githubDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="contact-row">
                <Phone size={18} className="contact-icon" />
                <div>
                  <div className="contact-label">PHONE</div>
                  <div className="contact-value">
                    <a href={`tel:${contact.phone.replace(/\s+/g, "")}`}>{contact.phone}</a>
                  </div>
                </div>
              </div>

              <div className="contact-row">
                <MapPin size={18} className="contact-icon" />
                <div>
                  <div className="contact-label">LOCATION</div>
                  <div className="contact-value">{contact.location}</div>
                </div>
              </div>
            </div>

            <a href={`mailto:${contact.email}`} className="cta-box">
              <p className="cta-text">{contact.ctaText}</p>
              <ArrowRight size={18} className="cta-arrow" />
            </a>
          </div>
        </div>
      </footer>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="project-number">{selectedProject.number}</span>
                <h3 id="modal-project-title" className="project-title" style={{ marginTop: "4px" }}>
                  {selectedProject.title}
                </h3>
                <p className="project-category">{selectedProject.category}</p>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <X size={18} />
              </button>
            </div>

            <div className="accent-bar" />

            <ul className="exp-list">
              {selectedProject.highlights.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>

            <div className="tech-pill-list">
              {selectedProject.tech.map((item) => (
                <span key={item} className="tech-pill">
                  {item}
                </span>
              ))}
            </div>

            <div className="project-links" style={{ marginTop: "22px" }}>
              <div className="project-link-group">
                {selectedProject.githubUrl ? (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link-text"
                  >
                    <GitHubIcon size={13} />
                    <span>GitHub Repo</span>
                  </a>
                ) : (
                  <span className="link-placeholder">[Add GitHub URL]</span>
                )}

                {selectedProject.liveUrl ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link-text"
                  >
                    <ExternalLink size={13} />
                    <span>Live Demo</span>
                  </a>
                ) : (
                  <span className="link-placeholder">[Add Live Demo URL]</span>
                )}

                {selectedProject.screenshots?.length > 0 && (
                  <button
                    type="button"
                    className={`screenshot-toggle-btn ${showScreenshots ? "is-active" : ""}`}
                    onClick={() => setShowScreenshots((prev) => !prev)}
                  >
                    <Image size={13} />
                    <span>
                      {showScreenshots
                        ? "Hide Screenshots"
                        : `Screenshots (${selectedProject.screenshots.length})`}
                    </span>
                  </button>
                )}
              </div>
            </div>

            {showScreenshots && selectedProject.screenshots?.length > 0 && (
              <div className="modal-gallery">
                <div className="modal-gallery-main">
                  <img
                    src={selectedProject.screenshots[activeScreenshot]}
                    alt={`${selectedProject.title} screenshot ${activeScreenshot + 1}`}
                  />
                </div>
                <div className="modal-gallery-thumbs">
                  {selectedProject.screenshots.map((src, idx) => (
                    <button
                      key={src}
                      type="button"
                      className={`modal-thumb-btn ${idx === activeScreenshot ? "is-active" : ""}`}
                      onClick={() => setActiveScreenshot(idx)}
                      aria-label={`View screenshot ${idx + 1}`}
                    >
                      <img src={src} alt={`${selectedProject.title} thumbnail ${idx + 1}`} />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
