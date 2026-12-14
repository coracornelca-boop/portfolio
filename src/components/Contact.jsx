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
          <h2 className="section-title">Travaillons ensemble</h2>
          <p className="section-subtitle">
            Disponible pour un emploi ou une mission freelance
          </p>
        </div>

        <div className="contact-wrapper">
          <div className="panel">
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">Nom</label>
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
                  <label htmlFor="contact-email-input" className="form-label">Email</label>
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
                  placeholder="Emploi, freelance"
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
                  placeholder="Votre projet ou votre proposition"
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                id="contact-submit-btn"
                type="submit"
                className="btn btn-primary btn-block"
              >
                {sent ? 'Messagerie ouverte' : <><Send size={16} strokeWidth={1.5} /> Envoyer le message</>}
              </button>
            </form>
          </div>

          <div className="contact-info-panel">
            <a
              id="contact-email"
              href={`mailto:${personalInfo.email}`}
              className="contact-info-card"
              aria-label="Email"
            >
              <Mail size={16} strokeWidth={1.5} />
              <div className="info-card-content">
                <span className="info-card-label">Email</span>
                <strong className="info-card-value">{personalInfo.email}</strong>
              </div>
            </a>

            <a
              id="contact-whatsapp"
              href={`https://wa.me/${personalInfo.phone.replace(/\s/g, '').replace('+', '')}`}
              target="_blank"
              rel="noreferrer"
              className="contact-info-card"
              aria-label="WhatsApp"
            >
              <Smartphone size={16} strokeWidth={1.5} />
              <div className="info-card-content">
                <span className="info-card-label">WhatsApp et téléphone</span>
                <strong className="info-card-value">{personalInfo.phone}</strong>
              </div>
            </a>

            <div className="contact-info-card" aria-label="Adresse">
              <MapPin size={16} strokeWidth={1.5} />
              <div className="info-card-content">
                <span className="info-card-label">Adresse</span>
                <strong className="info-card-value">{personalInfo.address}</strong>
              </div>
            </div>

            <a
              id="contact-project"
              href={personalInfo.projectUrl}
              target="_blank"
              rel="noreferrer"
              className="contact-info-card"
              aria-label="Projet phare"
            >
              <Globe size={16} strokeWidth={1.5} />
              <div className="info-card-content">
                <span className="info-card-label">Projet en production</span>
                <strong className="info-card-value">eic-manager.servepics.com</strong>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
