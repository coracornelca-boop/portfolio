import { personalInfo } from '../data';

// Données d'exemple pour l'aperçu de FaakiEnergie
const stations = [
  { name: 'Station Moungali', distance: '1,2 km', price: '695', status: 'Disponible', low: false },
  { name: 'Station Poto-Poto', distance: '2,4 km', price: '695', status: 'Disponible', low: false },
  { name: 'Station Talangaï', distance: '4,1 km', price: '700', status: 'Stock faible', low: true },
  { name: 'Station Mfilou', distance: '5,3 km', price: '695', status: 'Disponible', low: false },
];

function StationMap() {
  return (
    <svg
      className="phone-map"
      viewBox="0 0 280 240"
      role="presentation"
      focusable="false"
    >
      <rect width="280" height="240" fill="#ece6d9" />
      {/* Le fleuve */}
      <path
        d="M-10 196 C 60 156, 112 206, 176 156 S 262 114, 290 124"
        stroke="#bcd0d4"
        strokeWidth="30"
        fill="none"
        strokeLinecap="round"
      />
      {/* Routes */}
      <g stroke="#fdfbf7" fill="none" strokeLinecap="round">
        <path d="M24 -6 L 72 246" strokeWidth="6" />
        <path d="M-10 74 L 290 52" strokeWidth="6" />
        <path d="M152 -6 L 130 246" strokeWidth="4" />
        <path d="M-10 134 L 290 104" strokeWidth="3" />
        <path d="M216 -6 L 246 246" strokeWidth="3" />
        <path d="M-10 28 L 290 14" strokeWidth="2" />
      </g>
      {/* Stations */}
      <g fill="#dba23e">
        <circle cx="226" cy="76" r="5" />
        <circle cx="66" cy="112" r="5" />
        <circle cx="206" cy="160" r="5" opacity="0.5" />
      </g>
      {/* Station sélectionnée */}
      <g>
        <rect x="104" y="46" width="44" height="22" rx="6" fill="#dba23e" />
        <text
          x="126"
          y="61"
          textAnchor="middle"
          fontSize="12"
          fontWeight="500"
          fontFamily="'JetBrains Mono', monospace"
          fill="#1f1b16"
        >
          695
        </text>
        <circle cx="126" cy="80" r="4" fill="#dba23e" />
      </g>
      {/* Position de l'utilisateur */}
      <circle cx="150" cy="128" r="9" fill="rgba(31,27,22,0.14)" />
      <circle cx="150" cy="128" r="4" fill="#1f1b16" />
    </svg>
  );
}

function PhonePreview() {
  return (
    <figure className="phone-wrap">
      <div className="phone" aria-hidden="true">
        <div className="phone-screen">
          <div className="app-bar">
            <strong>FaakiEnergie</strong>
            <span>Brazzaville</span>
          </div>
          <StationMap />
          <div className="seg">
            <span className="on">Super</span>
            <span>Gasoil</span>
            <span>Gaz</span>
          </div>
          <ul className="station-list">
            {stations.map((s) => (
              <li className="station" key={s.name}>
                <div>
                  <div className="station-name">{s.name}</div>
                  <div className="station-meta">
                    <span className={`status-dot ${s.low ? 'low' : ''}`} />
                    {s.status} · {s.distance}
                  </div>
                </div>
                <div className="station-price">
                  {s.price} <small>F/L</small>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="phone-caption">Aperçu de FaakiEnergie · données d'exemple</figcaption>
    </figure>
  );
}

export default function Hero() {
  const handleScroll = (target) => {
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="home" aria-label="Introduction">
      <div className="container hero-inner">
        <div className="hero-content">
          <div className="hero-id rise" style={{ '--i': 0 }}>
            <img
              src={`${import.meta.env.BASE_URL}profile.png`}
              alt={`${personalInfo.name} ${personalInfo.lastName}`}
              className="hero-photo"
            />
            <div>
              <span className="hero-name">
                {personalInfo.name} {personalInfo.lastName}
              </span>
              <span className="hero-coords">Brazzaville · 4,26° S · 15,24° E</span>
            </div>
          </div>

          <h1 className="hero-title rise" style={{ '--i': 1 }}>
            Applications mobiles Flutter, de l'API à l'écran
          </h1>

          <p className="hero-lead rise" style={{ '--i': 2 }}>
            Diplômé en génie logiciel et certifié Laravel, je conçois des interfaces Flutter,
            j'intègre des API REST et je gère des bases PostgreSQL.
          </p>

          <div className="hero-actions rise" style={{ '--i': 3 }}>
            <button id="hero-contact-btn" className="btn btn-primary" onClick={() => handleScroll('contact')}>
              Me contacter
            </button>
            <button id="hero-projects-btn" className="btn btn-secondary" onClick={() => handleScroll('projects')}>
              Voir mes projets
            </button>
          </div>

          <ul className="hero-meta rise" style={{ '--i': 4 }}>
            {personalInfo.available && (
              <li>
                <span className="status-dot" />
                Disponible pour un emploi ou une mission freelance
              </li>
            )}
            <li className="no-dot">
              Sur l'App Store et Google Play : Kitunga, Mobembo Line
            </li>
          </ul>
        </div>

        <div className="rise" style={{ '--i': 2 }}>
          <PhonePreview />
        </div>
      </div>
    </section>
  );
}
