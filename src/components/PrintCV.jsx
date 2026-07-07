import React from 'react';
import { personalInfo, profile, qualities, education, projects, skillCategories, languages } from '../data';

export default function PrintCV() {
  const qrUrl = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&color=020818&data=" + encodeURIComponent(personalInfo.projectUrl);

  return (
    <div className="print-cv-wrapper" aria-hidden="true">
      {/* LEFT SIDEBAR (Dark Blue) */}
      <div className="print-sidebar">
        {/* Photo Container */}
        <div className="print-photo-container">
          <div className="print-photo-ring">
            <img src="/profile.png" alt="Profile" className="print-avatar" />
            <div className="print-photo-dot" />
          </div>
        </div>

        {/* Contact Section */}
        <div className="print-side-section">
          <h3 className="print-side-title">CONTACT</h3>
          <ul className="print-side-list">
            <li>
              <span className="print-side-icon">📞</span>
              <div>
                <strong>WhatsApp</strong>
                <span>{personalInfo.phone}</span>
              </div>
            </li>
            <li>
              <span className="print-side-icon">✉️</span>
              <div>
                <strong>Email</strong>
                <span>{personalInfo.email}</span>
              </div>
            </li>
            <li>
              <span className="print-side-icon">📍</span>
              <div>
                <strong>Adresse</strong>
                <span>{personalInfo.address}</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Compétences Section */}
        <div className="print-side-section">
          <h3 className="print-side-title">COMPÉTENCES</h3>
          <ul className="print-bullet-list">
            <li>Développement Web avec Laravel (PHP)</li>
            <li>Développement d'applications : Python, Java, C#, C++</li>
            <li>Développement Front-end : HTML5, CSS3, JavaScript, Bootstrap, React</li>
            <li>Développement Mobile : Flutter, Dart</li>
            <li>Conception d'API REST</li>
            <li>Bases de données : MySQL, Oracle, SQL Server, MongoDB</li>
            <li>Modélisation : UML, Merise</li>
            <li>Administration systèmes : Windows & Linux</li>
            <li>Utilisation de Git & GitHub</li>
          </ul>
        </div>

        {/* Qualités Section */}
        <div className="print-side-section">
          <h3 className="print-side-title">QUALITÉS</h3>
          <ul className="print-bullet-list orange-dots">
            {qualities.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
        </div>

        {/* Langues Section */}
        <div className="print-side-section">
          <h3 className="print-side-title">LANGUES</h3>
          <div className="print-langs">
            {languages.map((l, i) => (
              <div className="print-lang-item" key={i}>
                <div className="print-lang-info">
                  <span>{l.name}</span>
                  <span>{l.level}%</span>
                </div>
                <div className="print-lang-bar">
                  <div className="print-lang-fill" style={{ width: `${l.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* QR Code Section */}
        <div className="print-qr-section">
          <p className="print-qr-text">SCANNEZ-MOI</p>
          <p className="print-qr-subtext">Accédez à mon projet en production</p>
          <div className="print-qr-container">
            <img src={qrUrl} alt="QR Code" className="print-qr-img" />
          </div>
        </div>

        <div className="print-sidebar-footer">
          https://eic-manager.servepics.com/login
        </div>
      </div>

      {/* RIGHT CONTENT (White Background) */}
      <div className="print-main">
        {/* Header Title */}
        <header className="print-header">
          <h1 className="print-name">BITODI</h1>
          <h1 className="print-lastname">CORNELCA CLIANSENS</h1>
          <div className="print-subtitle-bar">
            Ingénieur Logiciel Junior | Développeur Full Stack | Développeur Laravel
          </div>
        </header>

        {/* PROFIL Section */}
        <section className="print-section">
          <h2 className="print-section-title">
            <span className="print-title-icon">👤</span> PROFIL
          </h2>
          <p className="print-profile-text">
            {profile}
          </p>
        </section>

        {/* FORMATION Section */}
        <section className="print-section">
          <h2 className="print-section-title">
            <span className="print-title-icon">🎓</span> FORMATION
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

        {/* PROJETS RÉALISÉS Section */}
        <section className="print-section">
          <h2 className="print-section-title">
            <span className="print-title-icon">💼</span> PROJETS RÉALISÉS
          </h2>
          <div className="print-projects">
            {projects.map((proj) => (
              <div className="print-project-card" key={proj.id}>
                <div className="print-project-header">
                  <div className="print-project-icon-box">
                    <span className="print-project-icon">{proj.icon}</span>
                  </div>
                  <div className="print-project-title-area">
                    <strong>{proj.title} – {proj.subtitle}</strong>
                  </div>
                  <div className="print-project-year-badge">{proj.year}</div>
                </div>
                <ul className="print-project-features">
                  {proj.features.map((feat, idx) => (
                    <li key={idx}>{feat}</li>
                  ))}
                </ul>
                {proj.link && (
                  <div className="print-project-link">
                    🔗 Lien : <span>{proj.link}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* COMPÉTENCES TECHNIQUES Section */}
        <section className="print-section">
          <h2 className="print-section-title">
            <span className="print-title-icon">💻</span> COMPÉTENCES TECHNIQUES
          </h2>
          <div className="print-tech-grid">
            {skillCategories.map((cat, i) => (
              <div className="print-tech-card" key={i}>
                <h4 className="print-tech-card-title">
                  {cat.icon} {cat.title.replace('Backend – ', '').replace('Frontend ', '')}
                </h4>
                <ul className="print-tech-list">
                  {cat.tags.map((t, idx) => (
                    <li key={idx}>• {t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* MES INFORMATIONS Section */}
        <section className="print-section" style={{ marginBottom: 0 }}>
          <h2 className="print-section-title">
            <span className="print-title-icon">👤</span> MES INFORMATIONS
          </h2>
          <div className="print-infos-grid">
            <div>
              <strong>Date de naissance</strong>
              <span>{personalInfo.birthDate}</span>
            </div>
            <div>
              <strong>Lieu de naissance</strong>
              <span>Brazzaville</span>
            </div>
            <div>
              <strong>Nationalité</strong>
              <span>{personalInfo.nationality}</span>
            </div>
            <div>
              <strong>Email</strong>
              <span>{personalInfo.email}</span>
            </div>
            <div style={{ gridColumn: 'span 2' }}>
              <strong>Passe-temps</strong>
              <span>Musique · Sport (Basket Ball) · Jeux Vidéos · Veille Technologique</span>
            </div>
          </div>
        </section>

        {/* Footer availability banner */}
        <div className="print-availability-banner">
          Disponible immédiatement pour un stage, un emploi ou une mission freelance.
        </div>
      </div>
    </div>
  );
}
