import { experiences } from '../data';
import { Briefcase, Smartphone, CheckCircle } from 'lucide-react';

export default function Experience() {
  return (
    <section className="section" id="experience" aria-label="Expérience">
      <div className="container">
        <div className="section-header">
          <span className="badge">Expérience</span>
          <h2 className="section-title" style={{ marginTop: 12 }}>
            Parcours <span>Professionnel</span>
          </h2>
          <p className="section-subtitle">
            Mes expériences concrètes en développement web et mobile.
          </p>
        </div>

        <div style={{ maxWidth: 800 }}>
          <div className="timeline">
            {experiences.map((exp, i) => (
              <div className="timeline-item" key={exp.id} id={`exp-item-${i}`}>
                <div className="timeline-dot" />
                <div className="glass-card timeline-card" style={{ padding: '28px 32px' }}>
                  <div className="timeline-year" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {i === 0 ? <Briefcase size={14} /> : <Smartphone size={14} />}
                    {exp.period}
                  </div>
                  <div className="timeline-degree">{exp.role}</div>
                  <div className="timeline-school">{exp.company} — {exp.location}</div>

                  <ul style={{
                    listStyle: 'none',
                    marginTop: 16,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}>
                    {exp.tasks.map((task, idx) => (
                      <li key={idx} style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 10,
                        color: 'var(--gray-300)',
                        fontSize: '0.9rem',
                        lineHeight: 1.6,
                      }}>
                        <span style={{ color: 'var(--gold-400)', fontWeight: 700, flexShrink: 0, marginTop: 2 }}>→</span>
                        {task}
                      </li>
                    ))}
                  </ul>

                  <div style={{
                    marginTop: 16,
                    padding: '10px 16px',
                    background: 'rgba(16, 185, 129, 0.08)',
                    border: '1px solid rgba(16, 185, 129, 0.2)',
                    borderRadius: 10,
                    fontSize: '0.88rem',
                    color: '#10b981',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}>
                    <CheckCircle size={16} /> {exp.result}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
