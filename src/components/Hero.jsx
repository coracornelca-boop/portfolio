import { useState, useEffect, useRef } from 'react';
import { personalInfo, profile, stats } from '../data';
import { Mail, Rocket, Code, MapPin } from 'lucide-react';

const roles = ["DART • FLUTTER • FLUTTERFLOW", "POSTGRESQL • SUPABASE • API REST", "Développeur Mobile Flutter"];

function TypeWriter({ words }) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !deleting) {
      setTimeout(() => setDeleting(true), 1800);
      return;
    }
    if (subIndex === 0 && deleting) {
      setDeleting(false);
      setIndex(p => (p + 1) % words.length);
      return;
    }
    const timeout = deleting ? 40 : 80;
    const t = setTimeout(() => {
      setSubIndex(p => p + (deleting ? -1 : 1));
    }, timeout);
    return () => clearTimeout(t);
  }, [subIndex, index, deleting, words]);

  useEffect(() => {
    const t = setInterval(() => setBlink(p => !p), 530);
    return () => clearInterval(t);
  }, []);

  return (
    <span>
      <strong>{words[index].substring(0, subIndex)}</strong>
      <span style={{ color: 'var(--gold-400)', opacity: blink ? 1 : 0 }}>|</span>
    </span>
  );
}

export default function Hero() {
  const handleScroll = (target) => {
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="home" aria-label="Introduction">
      <div className="hero-bg" />
      <div className="hero-grid" />

      <div className="container">
        <div className="hero-inner">
          {/* Content */}
          <div className="hero-content">
            <div className="hero-badge">
              <span className="badge">
                <span className="avail-dot" style={{ width: 6, height: 6 }} />
                Disponible pour un stage / emploi / freelance
              </span>
            </div>

            <p className="hero-hello">HELLO, I'M</p>
            <h1 className="hero-name">
              {personalInfo.name} <span className="highlight">{personalInfo.lastName}</span>
            </h1>

            <p className="hero-title">
              {personalInfo.title} &nbsp;·&nbsp;&nbsp;
              <TypeWriter words={roles} />
            </p>

            <p className="hero-description">{profile}</p>

            <div className="hero-actions">
              <button id="hero-contact-btn" className="btn-primary" onClick={() => handleScroll('contact')}>
                <Mail size={18} /> Me contacter
              </button>
              <button id="hero-projects-btn" className="btn-outline" onClick={() => handleScroll('projects')}>
                <Rocket size={18} /> Voir mes projets
              </button>
            </div>

            <div className="hero-trusted">
              <span className="trusted-title">TECHNOLOGIES FAVORITES</span>
              <div className="trusted-logos">
                <span>Flutter</span>
                <span>Dart</span>
                <span>FlutterFlow</span>
                <span>PostgreSQL</span>
                <span>Supabase</span>
                <span>API REST</span>
              </div>
            </div>
          </div>

          {/* Avatar Visual */}
          <div className="hero-visual">
            <div className="hero-avatar-wrapper">
              <div className="avatar-glow-bg" />
              <div className="avatar-ring" />
              <div className="avatar-ring-2" />
              <img
                src={`${import.meta.env.BASE_URL}profile.png`}
                alt="Bitodi Cornelca Cliansens – Développeur Mobile Flutter"
                className="hero-avatar"
              />
              <div className="floating-badge badge-1">
                <span className="badge-icon"><Code size={18} /></span>
                <div className="badge-text">
                  <strong>Mobile Dev</strong>
                  <span>Flutter · Dart</span>
                </div>
              </div>
              
              <div className="floating-experience-card">
                <span className="exp-num">2+</span>
                <span className="exp-label">Projets<br />Déployés</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
