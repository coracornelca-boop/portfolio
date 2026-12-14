import { projects } from '../data';
import { ExternalLink } from 'lucide-react';

const projectImages = {
  1: '/eic_manager_mockup.png',
  2: '/faaki_energie_mockup.png',
  3: '/eic_website_mockup.png',
  4: '/scout_website_mockup.png',
  5: '/kitunga_logo.png',
  6: '/mobembo_line_logo.png',
};

// Ces visuels sont des logos sur fond blanc, pas des captures d'écran
const logoProjects = new Set([5, 6]);

const projectCategoryLabels = {
  1: 'Application web',
  2: 'Application mobile · Flutter',
  3: 'Site vitrine · React',
  4: 'Site web · React',
  5: 'Application mobile · Flutter',
  6: 'Application mobile · Flutter',
};

export default function Projects() {
  return (
    <section className="section" id="projects" aria-label="Projets">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Réalisations</h2>
          <p className="section-subtitle">
            Des projets conçus, développés et mis en ligne
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => {
            const imgPath = projectImages[project.id];
            const catLabel = projectCategoryLabels[project.id];

            return (
              <article
                className="project-card"
                key={project.id}
                id={`project-${project.id}`}
              >
                {imgPath && (
                  <div className={`project-media ${logoProjects.has(project.id) ? 'logo' : ''}`}>
                    <img src={imgPath} alt={project.title} loading="lazy" />
                  </div>
                )}

                <div className="project-content">
                  <div className="project-body">
                    <div className="project-meta">
                      <span>{catLabel}</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                    <p className="project-description">{project.description}</p>

                    {project.features.length > 0 && (
                      <ul className="project-features">
                        {project.features.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="project-footer">
                    <div className="project-tech">
                      {project.tech.map((t) => (
                        <span className="tech-chip" key={t}>{t}</span>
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
                        <span>{project.linkLabel}</span> <ExternalLink size={14} strokeWidth={1.5} />
                      </a>
                    ) : (
                      <span className="project-wip">{project.linkLabel}</span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
