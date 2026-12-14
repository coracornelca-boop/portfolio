import { education } from '../data';

export default function Education() {
  return (
    <section className="section" id="education" aria-label="Formation">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Parcours académique</h2>
          <p className="section-subtitle">
            Ma formation en informatique et génie logiciel
          </p>
        </div>

        <div className="edu-grid">
          {education.map((item, i) => (
            <div className="timeline-card" key={item.degree} id={`edu-item-${i}`}>
              <div className="timeline-year">{item.period}</div>
              <div className="timeline-degree">{item.degree}</div>
              <div className="timeline-school">{item.school}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
