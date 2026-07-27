import { useState, useEffect } from 'react';
import { Send } from 'lucide-react';

const navItems = [
  { label: 'Accueil', href: '#home' },
  { label: 'À propos', href: '#about' },
  { label: 'Compétences', href: '#skills' },
  { label: 'Expérience', href: '#experience' },
  { label: 'Projets', href: '#projects' },
  { label: 'Formation', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navItems.map(i => i.href.slice(1));
      let current = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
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
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} role="navigation" aria-label="Navigation principale">
      <div className="navbar-inner">
        <a href="#home" className="nav-logo" onClick={e => handleNav(e, '#home')}>
          Cornelca<span>.</span>
        </a>

        <ul className="nav-links">
          {navItems.map(item => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`${active === item.href ? 'active' : ''} ${item.label === 'Contact' ? 'nav-cta' : ''}`}
                onClick={e => handleNav(e, item.href)}
                aria-current={active === item.href ? 'page' : undefined}
              >
                {item.label}
                {item.label === 'Contact' && <Send size={13} style={{ marginLeft: 6, verticalAlign: 'middle' }} />}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="hamburger"
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(o => !o)}
        >
          <span style={{ transform: menuOpen ? 'rotate(45deg) translateY(7px)' : '' }} />
          <span style={{ opacity: menuOpen ? 0 : 1 }} />
          <span style={{ transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : '' }} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background: 'rgba(2,8,24,0.97)',
          backdropFilter: 'blur(24px)',
          borderTop: '1px solid rgba(245,200,66,0.1)',
          padding: '16px 24px 24px',
        }}>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {navItems.map(item => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={e => handleNav(e, item.href)}
                  style={{
                    display: 'block',
                    padding: '12px 16px',
                    color: active === item.href ? 'var(--gold-400)' : 'var(--gray-300)',
                    textDecoration: 'none',
                    fontWeight: 500,
                    fontSize: '1rem',
                    borderRadius: '10px',
                    background: active === item.href ? 'rgba(245,200,66,0.08)' : 'transparent',
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
