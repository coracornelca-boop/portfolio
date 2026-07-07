import { personalInfo, profile, qualities } from '../data';

export default function About() {
  return (
    <section className="section" id="about" aria-label="À propos">
      <div className="container">
        <div className="section-header">
          <span className="badge">À propos</span>
          <h2 className="section-title" style={{ marginTop: 12 }}>
            Qui suis-<span>je</span> ?
          </h2>
          <p className="section-subtitle">
            Un développeur passionné, créatif et orienté solutions, basé à Brazzaville.
          </p>
        </div>

        <div className="about-grid">
          {/* Text */}
          <div className="about-text">
            <p>
              Titulaire d'une <strong>Licence en Génie Logiciel</strong> et certifié{' '}
              <strong>Laravel</strong> par l'École Numérique du Sénégal, je suis passionné
              par la conception et le développement d'applications web, mobiles et logicielles.
            </p>
            <p>
              J'ai une solide expérience dans la création de{' '}
              <strong>solutions numériques</strong>, la gestion de bases de données et le
              développement d'<strong>API REST</strong>. J'ai conçu et déployé une{' '}
              <strong>plateforme de gestion scolaire actuellement en production</strong>.
            </p>
            <p>
              Je suis disponible immédiatement pour un stage, un emploi ou une mission freelance.
              Mon objectif est de contribuer à des projets innovants tout en continuant à évoluer
              en tant que développeur.
            </p>

            {/* Info Grid */}
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">🎂 Date de naissance</span>
                <span className="info-value">{personalInfo.birthDate}</span>
              </div>
              <div className="info-item">
                <span className="info-label">🌍 Nationalité</span>
                <span className="info-value">{personalInfo.nationality}</span>
              </div>
              <div className="info-item">
                <span className="info-label">📍 Lieu de naissance</span>
                <span className="info-value">Brazzaville</span>
              </div>
              <div className="info-item">
                <span className="info-label">📧 Email</span>
                <span className="info-value" style={{ fontSize: '0.82rem' }}>{personalInfo.email}</span>
              </div>
              <div className="info-item">
                <span className="info-label">🎮 Passe-temps</span>
                <span className="info-value">Musique, Sport, Jeux Vidéos</span>
              </div>
              <div className="info-item">
                <span className="info-label">📚 Veille</span>
                <span className="info-value">Technologique</span>
              </div>
            </div>
          </div>

          {/* Qualities */}
          <div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.3rem',
              fontWeight: 700,
              color: 'var(--white)',
              marginBottom: 20,
            }}>
              ⭐ Mes qualités
            </h3>
            <div className="qualities-grid">
              {qualities.map((q, i) => (
                <div className="quality-item" key={i}>
                  <div className="quality-dot" />
                  {q}
                </div>
              ))}
            </div>

            {/* Availability ribbon */}
            <div className="avail-bar" style={{ marginTop: 32 }}>
              <div className="avail-dot" />
              Disponible immédiatement – Stage / Emploi / Freelance
            </div>

            {/* Buttons: Project & PDF generation */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: 16 }}>
              <a
                id="view-project-btn"
                href={personalInfo.projectUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
                style={{ textDecoration: 'none' }}
              >
                🌐 Projet phare
              </a>
              <button
                id="download-cv-btn"
                onClick={() => window.print()}
                className="btn-outline"
                style={{ cursor: 'pointer' }}
              >
                📄 Générer CV (PDF)
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
