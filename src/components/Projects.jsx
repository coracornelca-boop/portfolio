import { projects } from '../data';
import { School, Fuel, Globe, Users, ExternalLink, Wrench } from 'lucide-react';

const iconMap = {
  school: School,
  fuel: Fuel,
  globe: Globe,
  users: Users,
};

const projectImages = {
  1: '/eic_manager_mockup.png',
  2: '/faaki_energie_mockup.png',
  3: '/eic_website_mockup.png',
  4: '/scout_website_mockup.png',
};

const projectCategoryLabels = {
  1: 'Dashboard / Application Web',
  2: 'Application Mobile / Flutter',
  3: 'Site Web Vitrine / React',
  4: 'Portail Scout / React',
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
            const imgPath = projectImages[project.id];
            const catLabel = projectCategoryLabels[project.id];
            
            return (
              <article className="glass-card project-card" key={project.id} id={`project-${project.id}`}>
                {imgPath && (
                  <div className="project-image-container">
                    <img src={imgPath} alt={project.title} className="project-image" />
                    <div className="project-image-overlay" />
                    <div className="project-year-badge">{project.year}</div>
                  </div>
                )}
                
                <div className="project-body">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                    <div className="project-mini-icon">
                      <IconComponent size={14} color="var(--purple)" />
                    </div>
                    <span className="project-category-tag">{catLabel}</span>
                  </div>
                  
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
                      <span>{project.linkLabel}</span> <ExternalLink size={13} />
                    </a>
                  ) : (
                    <span style={{
                      color: 'var(--text-muted)',
                      fontSize: '0.82rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}>
                      <Wrench size={13} /> {project.linkLabel}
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
