import { projects } from '../data';
import { School, Fuel, Globe, Users, ExternalLink, Wrench } from 'lucide-react';

const iconMap = {
  school: School,
  fuel: Fuel,
  globe: Globe,
  users: Users,
};

export default function Projects() {
  return (
    <section className="section" id="projects" aria-label="Projets">
      <div className="container">
        <div className="section-header">
          <span className="badge">Projets</span>
          <h2 className="section-title" style={{ marginTop: 12 }}>
            Réalisations <span>Concrètes</span>
          </h2>
          <p className="section-subtitle">
            Des solutions que j'ai conçues, développées et déployées.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => {
            const IconComponent = iconMap[project.icon] || Globe;
            return (
              <article className="glass-card project-card" key={project.id} id={`project-${project.id}`}>
                <div className="project-card-header">
                  <div className="project-icon">
                    <IconComponent size={24} color="var(--gold-400)" />
                  </div>
                  <span className="project-year">{project.year}</span>
                </div>

                <div className="project-body">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p className="project-description">{project.description}</p>
                  <ul className="project-features">
                    {project.features.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-footer">
                  <div className="project-tech">
                    {project.tech.map((t, i) => (
                      <span className="tech-chip" key={i}>{t}</span>
                    ))}
                  </div>
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                      id={`project-link-${project.id}`}
                      aria-label={`Voir le projet ${project.title}`}
                    >
                      {project.linkLabel} <ExternalLink size={14} />
                    </a>
                  ) : (
                    <span style={{
                      color: 'var(--gray-500)',
                      fontSize: '0.82rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}>
                      <Wrench size={14} /> {project.linkLabel}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
