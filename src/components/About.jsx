import { personalInfo, profile, qualities } from '../data';
import { Star, Calendar, Globe, MapPin, Mail, Gamepad2, BookOpen, ExternalLink, FileText } from 'lucide-react';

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
              <strong>Développeur Web Full Stack Junior</strong> titulaire d'une{' '}
              <strong>Licence en Génie Logiciel</strong> et certifié{' '}
              <strong>Laravel</strong>, je conçois et déploie des applications web complètes
              de la base de données à l'interface utilisateur.
            </p>
            <p>
              J'ai développé et mis en production une{' '}
              <strong>plateforme de gestion scolaire</strong> utilisée quotidiennement
              par un établissement scolaire, gérant les élèves, notes, paiements et bulletins.
            </p>
            <p>
              Je cherche à mettre mes compétences en <strong>PHP/Laravel</strong> et{' '}
              <strong>React</strong> au service d'une équipe technique pour contribuer
              à des projets concrets à fort impact. Disponible immédiatement pour un
              stage, un emploi ou une mission freelance.
            </p>

            {/* Info Grid */}
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label"><Calendar size={14} /> Date de naissance</span>
                <span className="info-value">{personalInfo.birthDate}</span>
              </div>
              <div className="info-item">
                <span className="info-label"><Globe size={14} /> Nationalité</span>
                <span className="info-value">{personalInfo.nationality}</span>
              </div>
              <div className="info-item">
                <span className="info-label"><MapPin size={14} /> Lieu de naissance</span>
                <span className="info-value">Brazzaville</span>
              </div>
              <div className="info-item">
                <span className="info-label"><Mail size={14} /> Email</span>
                <span className="info-value" style={{ fontSize: '0.82rem' }}>{personalInfo.email}</span>
              </div>
              <div className="info-item">
                <span className="info-label"><Gamepad2 size={14} /> Passe-temps</span>
                <span className="info-value">Musique, Sport, Jeux Vidéos</span>
              </div>
              <div className="info-item">
                <span className="info-label"><BookOpen size={14} /> Veille</span>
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
              <Star size={20} style={{ verticalAlign: 'middle', marginRight: 8 }} />
              Mes qualités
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
                <ExternalLink size={18} /> Projet phare
              </a>
              <button
                id="download-cv-btn"
                onClick={() => window.print()}
                className="btn-outline"
                style={{ cursor: 'pointer' }}
              >
                <FileText size={18} /> Générer CV (PDF)
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
