import { useState, useEffect } from 'react';
import { personalInfo } from '../data';
import { Home, User, Code, Briefcase, Folder, GraduationCap, Mail, FileText, ArrowRight } from 'lucide-react';

const navItems = [
  { label: 'Accueil', href: '#home', icon: Home },
  { label: 'À propos', href: '#about', icon: User },
  { label: 'Compétences', href: '#skills', icon: Code },
  { label: 'Expérience', href: '#experience', icon: Briefcase },
  { label: 'Projets', href: '#projects', icon: Folder },
  { label: 'Formation', href: '#education', icon: GraduationCap },
  { label: 'Contact', href: '#contact', icon: Mail },
];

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

export default function Sidebar() {
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      const sections = navItems.map(i => i.href.slice(1));
      let current = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 150) {
          current = id;
        }
      }
      setActive(`#${current}`);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleContactScroll = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Obtenir les initiales pour le logo
  const logoInitials = `${personalInfo.name[0]}${personalInfo.lastName[0]}`;

  return (
    <aside className="sidebar-nav" aria-label="Navigation latérale fixe">
      {/* Header Info */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <span className="logo-box">{logoInitials}</span>
          <div className="logo-text">
            <span className="logo-name">{personalInfo.name}</span>
            <span className="logo-role">{personalInfo.title}</span>
          </div>
        </div>
      </div>

      {/* Nav Menu */}
      <nav className="sidebar-menu-wrapper" role="navigation">
        <ul className="sidebar-menu">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = active === item.href;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`sidebar-link ${isActive ? 'active' : ''}`}
                  onClick={e => handleNav(e, item.href)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon size={18} className="sidebar-link-icon" />
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Freelance Card */}
      <div className="sidebar-promo-card">
        <span className="promo-tag">Freelance</span>
        <h4 className="promo-title">Disponible pour vos projets</h4>
        <p className="promo-desc">Créons quelque chose de remarquable ensemble !</p>
        <button className="promo-btn" onClick={handleContactScroll}>
          <span>Me contacter</span>
          <ArrowRight size={14} />
        </button>
      </div>

      {/* CV Download block */}
      <div className="sidebar-cv-container">
        <button
          id="sidebar-download-cv-btn"
          onClick={() => window.print()}
          className="sidebar-cv-block"
          title="Imprimer ou enregistrer en PDF"
        >
          <div className="sidebar-cv-details">
            <span className="sidebar-cv-label">TÉLÉCHARGER CV</span>
            <span className="sidebar-cv-filename">Bitodi_Cornelca_CV.pdf</span>
          </div>
          <FileText size={16} className="sidebar-cv-icon" />
        </button>
      </div>

      {/* Social Follow */}
      <div className="sidebar-footer">
        <span className="footer-label">SUIVEZ-MOI</span>
        <div className="sidebar-socials">
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="sidebar-social-btn"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={16} />
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="sidebar-social-btn"
            aria-label="GitHub"
          >
            <GithubIcon size={16} />
          </a>
        </div>
      </div>

      {/* Wavy decorations at the bottom */}
      <div className="sidebar-waves" aria-hidden="true">
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M-20,180 C40,120 120,220 220,160" stroke="url(#wave-grad-1)" strokeWidth="2" opacity="0.3"/>
          <path d="M-20,140 C50,90 110,190 220,120" stroke="url(#wave-grad-2)" strokeWidth="1.5" opacity="0.2"/>
          <path d="M-20,100 C60,60 100,160 220,80" stroke="url(#wave-grad-3)" strokeWidth="1" opacity="0.15"/>
          <defs>
            <linearGradient id="wave-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
            <linearGradient id="wave-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
            <linearGradient id="wave-grad-3" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </aside>
  );
}
