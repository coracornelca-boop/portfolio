import { education } from '../data';

export default function Education() {
  return (
    <section className="section education-section" id="education" aria-label="Formation">
      <div className="container">
        <div className="section-header">
          <span className="badge">Formation</span>
          <h2 className="section-title" style={{ marginTop: 12 }}>
            Parcours <span>Académique</span>
          </h2>
          <p className="section-subtitle">
            Mon itinéraire de formation en informatique et génie logiciel.
          </p>
        </div>

        <div style={{ maxWidth: 720 }}>
          <div className="timeline">
            {education.map((item, i) => (
              <div className="timeline-item" key={i} id={`edu-item-${i}`}>
                <div className="timeline-dot" />
                <div className="glass-card timeline-card">
                  <div className="timeline-year">
                    {item.icon}&nbsp; {item.period}
                  </div>
                  <div className="timeline-degree">{item.degree}</div>
                  <div className="timeline-school">{item.school}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
