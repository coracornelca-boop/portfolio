import { personalInfo, qualities } from '../data';
import { ExternalLink, FileText } from 'lucide-react';

const infos = [
  { label: 'Date de naissance', value: personalInfo.birthDate },
  { label: 'Nationalité', value: personalInfo.nationality },
  { label: 'Lieu de naissance', value: 'Brazzaville' },
  { label: 'Email', value: personalInfo.email },
  { label: 'Passe-temps', value: 'Musique, sport, jeux vidéo' },
  { label: 'Veille', value: 'Technologique' },
];

export default function About() {
  return (
    <section className="section" id="about" aria-label="À propos">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Qui suis-je ?</h2>
          <p className="section-subtitle">
            Développeur orienté solutions, basé à Brazzaville
          </p>
        </div>

        <div className="about-grid">
          <div className="about-text">
            <p>
              <strong>Diplômé d’une Licence en Génie Logiciel</strong> et certifié{' '}
              <strong>Laravel</strong>, je suis développeur spécialisé dans la conception et le développement
              d’applications mobiles avec <strong>Flutter</strong> et <strong>Dart</strong>.
            </p>
            <p>
              Je maîtrise la création d’interfaces responsives, l’intégration d’<strong>API</strong> et la gestion des bases de données <strong>PostgreSQL</strong>.
            </p>
            <p>
              Autonome, rigoureux et passionné par le développement mobile, je suis capable de participer à la conception technique d’un projet, de développer des fonctionnalités performantes et de collaborer efficacement avec une équipe pour faire évoluer une application.
            </p>

            <dl className="info-list">
              {infos.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="subhead">Qualités</h3>
            <ul className="qualities">
              {qualities.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>

            <div className="about-actions">
              <a
                id="view-project-btn"
                href={personalInfo.projectUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <ExternalLink size={16} strokeWidth={1.5} /> Projet phare
              </a>
              <button
                id="download-cv-btn"
                onClick={() => window.print()}
                className="btn btn-secondary"
              >
                <FileText size={16} strokeWidth={1.5} /> Générer le CV (PDF)
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
