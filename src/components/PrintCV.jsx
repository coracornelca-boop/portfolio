import React from 'react';
import { personalInfo, profile, qualities, education, experiences, projects, skillCategories, languages } from '../data';
import { Phone, Mail, MapPin, Globe, User, Briefcase, GraduationCap, Rocket, ExternalLink, CheckCircle, School, Fuel, Users } from 'lucide-react';

function GithubIcon({ size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const projectIconMap = {
  school: School,
  fuel: Fuel,
  globe: Globe,
  users: Users,
};

export default function PrintCV() {
  const qrUrl = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&color=020818&data=" + encodeURIComponent(personalInfo.portfolio);

  return (
    <div className="print-cv-wrapper" aria-hidden="true">
      {/* LEFT SIDEBAR (Dark Blue) */}
      <div className="print-sidebar">
        {/* Photo Container */}
        <div className="print-photo-container">
          <div className="print-photo-ring">
            <img src={`${import.meta.env.BASE_URL}profile.png`} alt="Profile" className="print-avatar" />
            <div className="print-photo-dot" />
          </div>
        </div>

        {/* Contact Section */}
        <div className="print-side-section">
          <h3 className="print-side-title">CONTACT</h3>
          <ul className="print-side-list">
            <li>
              <span className="print-side-icon"><Phone size={12} /></span>
              <div>
                <strong>Téléphone</strong>
                <span>{personalInfo.phone}</span>
              </div>
            </li>
            <li>
              <span className="print-side-icon"><Mail size={12} /></span>
              <div>
                <strong>Email</strong>
                <span>{personalInfo.email}</span>
              </div>
            </li>
            <li>
              <span className="print-side-icon"><MapPin size={12} /></span>
              <div>
                <strong>Localisation</strong>
                <span>{personalInfo.location}</span>
              </div>
            </li>
            <li>
              <span className="print-side-icon"><Globe size={12} /></span>
              <div>
                <strong>Portfolio</strong>
                <span>portfoliocora.netlify.app</span>
              </div>
            </li>
            <li>
              <span className="print-side-icon"><LinkedinIcon size={12} /></span>
              <div>
                <strong>LinkedIn</strong>
                <span>linkedin.com/in/cora-cornelca</span>
              </div>
            </li>
            <li>
              <span className="print-side-icon"><GithubIcon size={12} /></span>
              <div>
                <strong>GitHub</strong>
                <span>github.com/corabitodi92-hash</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Compétences Section */}
        <div className="print-side-section">
          <h3 className="print-side-title">COMPÉTENCES</h3>
          {skillCategories.map((cat, i) => (
            <div key={i} style={{ marginBottom: 6 }}>
              <div style={{ fontSize: '7pt', fontWeight: 700, color: '#f5c842', marginBottom: 2, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {cat.title}
              </div>
              <ul className="print-bullet-list">
                {cat.tags.map((tag, idx) => (
                  <li key={idx}>{tag}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Langues Section */}
        <div className="print-side-section">
          <h3 className="print-side-title">LANGUES</h3>
          <div className="print-langs">
            {languages.map((l, i) => (
              <div className="print-lang-item" key={i}>
                <div className="print-lang-info">
                  <span>{l.name}</span>
                  <span>{l.label}</span>
                </div>
                <div className="print-lang-bar">
                  <div className="print-lang-fill" style={{ width: `${l.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Qualités Section */}
        <div className="print-side-section">
          <h3 className="print-side-title">QUALITÉS</h3>
          <ul className="print-bullet-list orange-dots">
            {qualities.slice(0, 6).map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
        </div>

        {/* QR Code Section */}
        <div className="print-qr-section">
          <p className="print-qr-text">SCANNEZ-MOI</p>
          <p className="print-qr-subtext">Accédez à mon portfolio</p>
          <div className="print-qr-container">
            <img src={qrUrl} alt="QR Code Portfolio" className="print-qr-img" />
          </div>
        </div>

        <div className="print-sidebar-footer">
          portfoliocora.netlify.app
        </div>
      </div>

      {/* RIGHT CONTENT (White Background) */}
      <div className="print-main">
        {/* Header Title */}
        <header className="print-header">
          <div className="print-name">BITODI</div>
          <div className="print-lastname">CORNELCA CLIANSENS</div>
          <div className="print-subtitle-bar">
            DÉVELOPPEUR MOBILE FLUTTER | DART • FLUTTER • FLUTTERFLOW • POSTGRESQL • SUPABASE • API REST
          </div>
        </header>

        {/* PROFIL Section */}
        <section className="print-section">
          <h2 className="print-section-title">
            <span className="print-title-icon"><User size={12} /></span> PROFIL
          </h2>
          <p className="print-profile-text">
            {profile}
          </p>
        </section>

        {/* EXPÉRIENCE PROFESSIONNELLE Section */}
        <section className="print-section">
          <h2 className="print-section-title">
            <span className="print-title-icon"><Briefcase size={12} /></span> EXPÉRIENCE PROFESSIONNELLE
          </h2>
          <div className="print-experiences">
            {experiences.map((exp) => (
              <div className="print-exp-card" key={exp.id}>
                <div className="print-exp-header">
                  <div>
                    <strong className="print-exp-role">{exp.role}</strong>
                    <div className="print-exp-company">{exp.location ? `${exp.company} — ${exp.location}` : exp.company}</div>
                  </div>
                  <div className="print-exp-period">{exp.period}</div>
                </div>
                <ul className="print-exp-tasks">
                  {exp.tasks.map((task, idx) => (
                    <li key={idx}>{task}</li>
                  ))}
                </ul>
                <div className="print-exp-result">
                  <CheckCircle size={10} /> <strong>Résultat :</strong> {exp.result}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FORMATION Section */}
        <section className="print-section">
          <h2 className="print-section-title">
            <span className="print-title-icon"><GraduationCap size={12} /></span> FORMATION
          </h2>
          <div className="print-timeline">
            {education.map((edu, i) => (
              <div className="print-timeline-item" key={i}>
                <div className="print-timeline-dot" />
                <div className="print-timeline-content">
                  <div className="print-timeline-header">
                    <strong>{edu.degree}</strong>
                    <span className="print-timeline-year">{edu.period}</span>
                  </div>
                  <span className="print-timeline-school">{edu.school}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJETS Section */}
        <section className="print-section">
          <h2 className="print-section-title">
            <span className="print-title-icon"><Rocket size={12} /></span> PROJETS
          </h2>
          <div className="print-projects">
            {projects.map((proj) => {
              const ProjIcon = projectIconMap[proj.icon] || Globe;
              return (
                <div className="print-project-card" key={proj.id}>
                  <div className="print-project-header">
                    <div className="print-project-icon-box">
                      <ProjIcon size={12} color="#071d49" />
                    </div>
                    <div className="print-project-title-area">
                      <strong>{proj.title}</strong>
                      <div className="print-project-subtitle">{proj.subtitle}</div>
                    </div>
                    <div className="print-project-year-badge">{proj.year}</div>
                  </div>
                  <p className="print-project-desc">{proj.description}</p>
                  {proj.features.length > 0 && (
                    <ul className="print-project-features">
                      {proj.features.slice(0, 4).map((feat, idx) => (
                        <li key={idx}>{feat}</li>
                      ))}
                    </ul>
                  )}
                  <div className="print-project-tech">
                    {proj.tech.map((t, idx) => (
                      <span className="print-tech-chip" key={idx}>{t}</span>
                    ))}
                  </div>
                  {proj.link && (
                    <div className="print-project-link">
                      <ExternalLink size={9} /> <span>{proj.link}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Footer availability banner */}
        <div className="print-availability-banner">
          Disponible immédiatement — Emploi / Freelance
        </div>
      </div>
    </div>
  );
}
