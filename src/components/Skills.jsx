import { useEffect, useRef, useState } from 'react';
import { skillCategories, languages } from '../data';

function LanguageBar({ name, level, label, visible }) {
  return (
    <div className="lang-item">
      <div className="lang-header">
        <span className="lang-name">{name}</span>
        <span className="lang-level">{label}</span>
      </div>
      <div className="lang-bar">
        <div
          className="lang-fill"
          style={{ transform: `scaleX(${visible ? level / 100 : 0})` }}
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

  return (
    <section className="section" id="skills" aria-label="Compétences">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Stack technique</h2>
          <p className="section-subtitle">
            Les frameworks, bases de données et outils que j'utilise au quotidien
          </p>
        </div>

        <div className="skills-layout">
          <div className="skill-rows">
            {skillCategories.map((cat) => (
              <div className="skill-row" key={cat.title}>
                <h3 className="skill-row-title">{cat.title}</h3>
                <div className="skill-tags">
                  {cat.tags.map((tag) => (
                    <span className="skill-tag" key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="panel" ref={ref}>
            <h3 className="subhead">Langues parlées</h3>
            <div className="lang-bars">
              {languages.map((lang) => (
                <LanguageBar key={lang.name} {...lang} visible={visible} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
