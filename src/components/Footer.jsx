import { personalInfo } from '../data';
import { Globe, Mail, Smartphone } from 'lucide-react';

function GithubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const quickLinks = [
  { id: 'home', label: 'Accueil' },
  { id: 'about', label: 'À propos' },
  { id: 'skills', label: 'Compétences' },
  { id: 'experience', label: 'Expérience' },
  { id: 'projects', label: 'Projets' },
  { id: 'education', label: 'Formation' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const whatsapp = `https://wa.me/${personalInfo.phone.replace(/\s/g, '').replace('+', '')}`;

  const handleNav = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-top">
          <div>
            <div className="footer-name">
              {personalInfo.name} {personalInfo.lastName}
            </div>
            <p className="footer-tagline">{personalInfo.title} · Brazzaville</p>
          </div>

          <div className="social-links" role="list" aria-label="Liens sociaux">
            <a id="footer-github" href={personalInfo.github} target="_blank" rel="noreferrer" className="social-btn" role="listitem" aria-label="GitHub" title="GitHub">
              <GithubIcon />
            </a>
            <a id="footer-linkedin" href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="social-btn" role="listitem" aria-label="LinkedIn" title="LinkedIn">
              <LinkedinIcon />
            </a>
            <a id="footer-portfolio" href={personalInfo.portfolio} target="_blank" rel="noreferrer" className="social-btn" role="listitem" aria-label="Portfolio" title="Portfolio">
              <Globe size={16} strokeWidth={1.5} />
            </a>
            <a id="footer-email" href={`mailto:${personalInfo.email}`} className="social-btn" role="listitem" aria-label="Email" title="Email">
              <Mail size={16} strokeWidth={1.5} />
            </a>
            <a id="footer-whatsapp" href={whatsapp} target="_blank" rel="noreferrer" className="social-btn" role="listitem" aria-label="WhatsApp" title="WhatsApp">
              <Smartphone size={16} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <nav aria-label="Navigation pied de page">
            <ul className="footer-nav">
              {quickLinks.map(({ id, label }) => (
                <li key={id}>
                  <button onClick={() => handleNav(id)}>{label}</button>
                </li>
              ))}
            </ul>
          </nav>

          <p className="footer-copy">
            © {year} {personalInfo.name} {personalInfo.lastName}. Tous droits réservés
          </p>
        </div>
      </div>
    </footer>
  );
}
