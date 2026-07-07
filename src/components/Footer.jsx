import { personalInfo } from '../data';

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
        <p className="footer-tagline">Ingénieur Logiciel Junior · Développeur Full Stack</p>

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
            💻
          </a>
          <a
            id="footer-email"
            href={`mailto:${personalInfo.email}`}
            className="social-btn"
            role="listitem"
            aria-label="Email"
            title="Email"
          >
            ✉️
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
            📱
          </a>
          <a
            id="footer-project"
            href={personalInfo.projectUrl}
            target="_blank"
            rel="noreferrer"
            className="social-btn"
            role="listitem"
            aria-label="Projet en production"
            title="Projet en production"
          >
            🌐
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
            {['home', 'about', 'skills', 'projects', 'education', 'contact'].map(id => (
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
                   id === 'projects' ? 'Projets' :
                   id === 'education' ? 'Formation' : 'Contact'}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <p className="footer-copy">
          © {year} Bitodi Cornelca Cliansens. Tous droits réservés.
          &nbsp;·&nbsp; Fait avec ❤️ à Brazzaville
        </p>
      </div>
    </footer>
  );
}
