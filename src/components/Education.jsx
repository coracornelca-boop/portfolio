import { education } from '../data';
import { GraduationCap, FileText, Code, School } from 'lucide-react';

const iconMap = {
  "graduation-cap": GraduationCap,
  "file-text": FileText,
  "code": Code,
  "school": School,
};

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
            {education.map((item, i) => {
              const IconComponent = iconMap[item.icon] || GraduationCap;
              return (
                <div className="timeline-item" key={i} id={`edu-item-${i}`}>
                  <div className="timeline-dot" />
                  <div className="glass-card timeline-card">
                    <div className="timeline-year" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <IconComponent size={14} />
                      {item.period}
                    </div>
                    <div className="timeline-degree">{item.degree}</div>
                    <div className="timeline-school">{item.school}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
