import { useEffect, useRef, useState } from 'react';
import { skillCategories, languages } from '../data';
import { Languages, Code, Layers, Database, Wrench, ArrowRight } from 'lucide-react';

const skillIconMap = {
  code: Code,
  layers: Layers,
  database: Database,
  wrench: Wrench,
};

function LanguageBar({ name, level, label, visible }) {
  return (
    <div className="lang-item">
      <div className="lang-header">
        <span className="lang-name">{name}</span>
        <span className="lang-pct">{label}</span>
      </div>
      <div className="lang-bar">
        <div
          className="lang-fill"
          style={{ width: visible ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleProjectsScroll = (e) => {
    e.preventDefault();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="section skills-section" id="skills" aria-label="Compétences">
      <div className="container">
        <div className="section-header">
          <span className="badge">Compétences</span>
          <h2 className="section-title" style={{ marginTop: 12 }}>
            Stack <span>Technique</span>
          </h2>
          <p className="section-subtitle">
            Les technologies et outils que j'utilise pour créer des solutions performantes.
          </p>
        </div>

        {/* Skills Cards */}
        <div className="skills-grid">
          {skillCategories.map((cat, i) => {
            const IconComponent = skillIconMap[cat.icon] || Code;
            return (
              <div className="glass-card skill-card" key={i}>
                <div className="skill-card-header">
                  <div className={`skill-icon ${cat.iconClass}`}>
                    <IconComponent size={22} />
                  </div>
                  <div className="skill-card-title">{cat.title}</div>
                </div>
                <div className="skill-tags">
                  {cat.tags.map((tag, j) => (
                    <span className="skill-tag" key={j}>{tag}</span>
                  ))}
                </div>
                <div className="skill-card-footer">
                  <a href="#projects" className="skill-learn-more" onClick={handleProjectsScroll}>
                    <span>Voir les projets</span>
                    <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Languages */}
        <div className="glass-card" style={{ padding: '36px', maxWidth: 600 }} ref={ref}>
          <h3 className="languages-title">
            <Languages size={22} style={{ verticalAlign: 'middle', marginRight: 8 }} />
            Langues parlées
          </h3>
          <div className="lang-bars">
            {languages.map((lang, i) => (
              <LanguageBar key={i} {...lang} visible={visible} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
