import { personalInfo } from '../data';
import { Globe, Mail, Smartphone } from 'lucide-react';

function GithubIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  const handleNav = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        {/* Availability */}
        <div className="avail-bar" style={{ maxWidth: 420, margin: '0 auto 28px' }}>
          <div className="avail-dot" />
          Disponible immédiatement – Stage / Emploi / Freelance
        </div>

        <div className="footer-name">
          Bitodi Cornelca<span> Cliansens</span>
        </div>
        <p className="footer-tagline">Développeur Mobile Flutter · DART • FLUTTER • FLUTTERFLOW • POSTGRESQL • SUPABASE • API REST</p>

        {/* Social links */}
        <div className="footer-socials" role="list" aria-label="Liens sociaux">
          <a
            id="footer-github"
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="social-btn"
            role="listitem"
            aria-label="GitHub"
            title="GitHub"
          >
            <GithubIcon size={18} />
          </a>
          <a
            id="footer-linkedin"
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="social-btn"
            role="listitem"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            id="footer-portfolio"
            href={personalInfo.portfolio}
            target="_blank"
            rel="noreferrer"
            className="social-btn"
            role="listitem"
            aria-label="Portfolio"
            title="Portfolio"
          >
            <Globe size={18} />
          </a>
          <a
            id="footer-email"
            href={`mailto:${personalInfo.email}`}
            className="social-btn"
            role="listitem"
            aria-label="Email"
            title="Email"
          >
            <Mail size={18} />
          </a>
          <a
            id="footer-whatsapp"
            href={`https://wa.me/${personalInfo.phone.replace(/\s/g, '').replace('+', '')}`}
            target="_blank"
            rel="noreferrer"
            className="social-btn"
            role="listitem"
            aria-label="WhatsApp"
            title="WhatsApp"
          >
            <Smartphone size={18} />
          </a>
        </div>

        {/* Quick nav */}
        <nav aria-label="Navigation pied de page" style={{ marginBottom: 24 }}>
          <ul style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '8px',
            flexWrap: 'wrap',
            listStyle: 'none',
          }}>
            {['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact'].map(id => (
              <li key={id}>
                <button
                  onClick={() => handleNav(id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--gray-500)',
                    cursor: 'pointer',
                    fontSize: '0.82rem',
                    padding: '4px 8px',
                    borderRadius: '6px',
                    transition: 'color 0.2s',
                    textTransform: 'capitalize',
                  }}
                  onMouseOver={e => e.target.style.color = 'var(--gold-400)'}
                  onMouseOut={e => e.target.style.color = 'var(--gray-500)'}
                >
                  {id === 'home' ? 'Accueil' :
                   id === 'about' ? 'À propos' :
                   id === 'skills' ? 'Compétences' :
                   id === 'experience' ? 'Expérience' :
                   id === 'projects' ? 'Projets' :
                   id === 'education' ? 'Formation' : 'Contact'}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <p className="footer-copy">
          © {year} Bitodi Cornelca Cliansens. Tous droits réservés.
          &nbsp;·&nbsp; Fait avec passion à Brazzaville
        </p>
      </div>
    </footer>
  );
}
