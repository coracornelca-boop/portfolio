import { experiences } from '../data';

export default function Experience() {
  return (
    <section className="section" id="experience" aria-label="Expérience">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Parcours professionnel</h2>
          <p className="section-subtitle">
            Mes expériences en développement web et mobile
          </p>
        </div>

        <div className="timeline">
          {experiences.map((exp, i) => (
            <div className="timeline-item" key={exp.id} id={`exp-item-${i}`}>
              <div className="timeline-dot" />
              <div className="timeline-card">
                <div className="timeline-year">{exp.period}</div>
                <div className="timeline-degree">{exp.role}</div>
                <div className="timeline-school">{exp.location ? `${exp.company} · ${exp.location}` : exp.company}</div>

                <ul className="task-list">
                  {exp.tasks.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>

                <p className="result">
                  <small>Résultat</small>
                  {exp.result}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
