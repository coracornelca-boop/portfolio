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
          {/* Column 1: Promo Gradient Card */}
          <div className="contact-promo-panel">
            <div className="promo-panel-icon-box">
              <Send size={24} />
            </div>
            <h3 className="promo-panel-title">
              Travaillons<br />Ensemble !
            </h3>
            <p className="promo-panel-desc">
              Vous avez un projet en tête ou une opportunité à partager ? Créons quelque chose d'incroyable.
            </p>
          </div>

          {/* Column 2: Form */}
          <div className="glass-card contact-form-panel">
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
                {sent ? '✅ Message envoyé !' : <><Send size={16} /> Envoyer le message</>}
              </button>
            </form>
          </div>

          {/* Column 3: Contact Info */}
          <div className="contact-info-panel">
            <a
              id="contact-email"
              href={`mailto:${personalInfo.email}`}
              className="contact-info-card"
              aria-label="Email"
            >
              <div className="info-card-icon"><Mail size={16} /></div>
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
              <div className="info-card-icon"><Smartphone size={16} /></div>
              <div className="info-card-content">
                <span className="info-card-label">WhatsApp / Téléphone</span>
                <strong className="info-card-value">{personalInfo.phone}</strong>
              </div>
            </a>

            <div className="contact-info-card" style={{ cursor: 'default' }} aria-label="Adresse">
              <div className="info-card-icon"><MapPin size={16} /></div>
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
              <div className="info-card-icon"><Globe size={16} /></div>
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
