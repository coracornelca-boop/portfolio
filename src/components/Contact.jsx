import { useState } from 'react';
import { personalInfo } from '../data';
import { Smartphone, Mail, MapPin, Globe, Send } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailto = `mailto:${personalInfo.email}?subject=${encodeURIComponent(form.subject || 'Contact depuis portfolio')}&body=${encodeURIComponent(`Nom: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
    window.location.href = mailto;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section className="section" id="contact" aria-label="Contact">
      <div className="container">
        <div className="section-header">
          <span className="badge">Contact</span>
          <h2 className="section-title" style={{ marginTop: 12 }}>
            Travaillons <span>Ensemble</span>
          </h2>
          <p className="section-subtitle">
            Disponible pour un stage, un emploi ou une mission freelance. N'hésitez pas à me contacter !
          </p>
        </div>

        <div className="contact-wrapper">
          {/* Info side */}
          <div className="contact-info">
            <h3 className="contact-headline">
              Prêt à donner vie à<br />votre <span>prochain projet</span> ?
            </h3>
            <p className="contact-subtext">
              Je suis actuellement disponible et à la recherche d'opportunités professionnelles.
              Que vous ayez un projet à développer ou une opportunité à partager, contactez-moi !
            </p>

            <div className="contact-items">
              <a
                id="contact-whatsapp"
                href={`https://wa.me/${personalInfo.phone.replace(/\s/g, '').replace('+', '')}`}
                target="_blank"
                rel="noreferrer"
                className="contact-item"
                aria-label="WhatsApp"
              >
                <div className="contact-item-icon"><Smartphone size={20} /></div>
                <div className="contact-item-text">
                  <strong>WhatsApp</strong>
                  <span>{personalInfo.phone}</span>
                </div>
              </a>

              <a
                id="contact-email"
                href={`mailto:${personalInfo.email}`}
                className="contact-item"
                aria-label="Email"
              >
                <div className="contact-item-icon"><Mail size={20} /></div>
                <div className="contact-item-text">
                  <strong>Email</strong>
                  <span>{personalInfo.email}</span>
                </div>
              </a>

              <div className="contact-item" style={{ cursor: 'default' }} aria-label="Adresse">
                <div className="contact-item-icon"><MapPin size={20} /></div>
                <div className="contact-item-text">
                  <strong>Adresse</strong>
                  <span>{personalInfo.address}, Brazzaville</span>
                </div>
              </div>

              <a
                id="contact-project"
                href={personalInfo.projectUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-item"
                aria-label="Projet en production"
              >
                <div className="contact-item-icon"><Globe size={20} /></div>
                <div className="contact-item-text">
                  <strong>Projet en production</strong>
                  <span>eic-manager.servepics.com</span>
                </div>
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="glass-card contact-form">
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.2rem',
              fontWeight: 700,
              marginBottom: 24,
              color: 'var(--white)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}>
              <Send size={20} /> Envoyer un message
            </h3>

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">Votre nom</label>
                  <input
                    id="contact-name"
                    className="form-input"
                    type="text"
                    name="name"
                    placeholder="Jean Dupont"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email-input" className="form-label">Votre email</label>
                  <input
                    id="contact-email-input"
                    className="form-input"
                    type="email"
                    name="email"
                    placeholder="jean@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject" className="form-label">Sujet</label>
                <input
                  id="contact-subject"
                  className="form-input"
                  type="text"
                  name="subject"
                  placeholder="Proposition de stage, projet freelance..."
                  value={form.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">Message</label>
                <textarea
                  id="contact-message"
                  className="form-input"
                  name="message"
                  placeholder="Décrivez votre projet ou opportunité..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                id="contact-submit-btn"
                type="submit"
                className="btn-primary btn-submit"
              >
                {sent ? '✅ Message envoyé !' : <><Send size={18} /> Envoyer le message</>}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
