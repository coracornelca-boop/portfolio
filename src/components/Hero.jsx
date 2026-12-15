import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { personalInfo, projects } from '../data';
import { useSpringTranslate } from '../spring';
import { GithubIcon, LinkedinIcon, Magnetic, StarMark, TiktokIcon } from './ui';

const navLinks = [
  { label: 'Projets', href: '#work', count: projects.length },
  { label: 'Services', href: '#services', count: 4 },
  { label: 'Expérience', href: '#experience', count: 3 },
  { label: 'Compétences', href: '#skills', accent: true },
  { label: 'Contact', href: '#contact' },
];

function AvailabilityPill() {
  return (
    <span className="pill px-3.5 py-2 text-[13px] font-medium md:text-sm">
      <span className="size-2.5 animate-pulse-dot rounded-full bg-ok" />
      <span className="max-sm:hidden">Disponible pour de nouveaux projets</span>
      <span className="sm:hidden">Disponible</span>
    </span>
  );
}

function Letters({ text, offset = 0 }) {
  return text.split('').map((ch, i) => (
    <span key={i} className="inline-block overflow-hidden align-bottom">
      <span className="split-inner" style={{ '--d': `${(offset + i) * 70}ms` }}>
        {ch}
      </span>
    </span>
  ));
}

export default function Hero({ ready }) {
  const [menu, setMenu] = useState(false);
  const [hover, setHover] = useState(false);
  const boxRef = useRef(null);
  const revealRef = useRef(null);
  const shiftRef = useRef(null);
  const shift = useSpringTranslate(shiftRef, { stiffness: 60, damping: 20 });

  // Verrouille le scroll quand le menu mobile est ouvert
  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menu]);

  // Portrait : le cercle de couleur suit la souris, la photo bouge légèrement
  const place = (e) => {
    const r = boxRef.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    revealRef.current.style.setProperty('--x', `${x}%`);
    revealRef.current.style.setProperty('--y', `${y}%`);
    return { x, y };
  };
  const onEnter = (e) => {
    if (e.pointerType !== 'mouse') return;
    place(e);
    setHover(true);
  };
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const { x, y } = place(e);
    const dx = ((x / 100 - 0.5) * 14).toFixed(1);
    const dy = ((y / 100 - 0.5) * 8).toFixed(1);
    shift.set(Number(dx), Number(dy));
  };
  const onLeave = (e) => {
    if (e.pointerType !== 'mouse') return;
    shift.set(0, 0);
    setHover(false);
  };
  const onTap = (e) => {
    if (e.nativeEvent.pointerType === 'mouse') return;
    revealRef.current.style.setProperty('--x', '50%');
    revealRef.current.style.setProperty('--y', '35%');
    setHover((h) => !h);
  };

  const fade = (delay) => ({
    className: 'transition-all duration-[1100ms] ease-out-expo',
    style: {
      opacity: ready ? 1 : 0,
      transform: ready ? 'none' : 'translateY(30px)',
      transitionDelay: `${delay}ms`,
    },
  });

  const socials = [
    { label: 'TikTok', href: personalInfo.tiktok, Icon: TiktokIcon },
    { label: 'LinkedIn', href: personalInfo.linkedin, Icon: LinkedinIcon },
    { label: 'GitHub', href: personalInfo.github, Icon: GithubIcon },
  ];

  return (
    <section id="top" className="relative px-3 pt-3 md:px-6 md:pt-6">
      <div className="frame relative mx-auto flex min-h-[calc(100svh-24px)] max-w-[1440px] flex-col overflow-hidden bg-paper md:min-h-[calc(100svh-48px)]">
        {/* Barre de navigation */}
        <nav className="relative z-30 flex items-center justify-between gap-4 px-5 pt-5 md:px-12 md:pt-9">
          <AvailabilityPill />

          <ul className="hidden items-center gap-8 lg:flex xl:gap-14">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="group relative text-[15px] font-medium text-ink">
                  <span className={l.accent ? 'text-accent' : ''}>{l.label}</span>
                  {l.count != null && (
                    <span className="ml-1.5 text-xs text-muted/70">[{l.count}]</span>
                  )}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-out-expo group-hover:origin-left group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="btn-dark hidden px-5 py-3 text-[15px] font-medium transition-transform hover:-translate-y-0.5 lg:inline-flex"
          >
            Parlons-en <ArrowUpRight className="size-4" strokeWidth={1.8} />
          </a>

          <button
            className="btn-dark relative z-[95] size-11 justify-center lg:hidden"
            aria-label={menu ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menu}
            onClick={() => setMenu((m) => !m)}
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-0.5 w-4 bg-white transition-all duration-300 ${menu ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'}`}
              />
              <span
                className={`absolute left-0 h-0.5 w-4 bg-white transition-all duration-300 ${menu ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-0'}`}
              />
            </span>
          </button>
        </nav>

        {/* Gros titre */}
        <h1
          className={`relative z-0 mt-10 select-none whitespace-nowrap text-center font-display text-[clamp(1.9rem,8vw,8.2rem)] font-bold leading-[0.9] tracking-[0.01em] md:mt-14 ${ready ? 'in' : ''}`}
          aria-label={`${personalInfo.name} ${personalInfo.lastName}`}
        >
          <span className="text-outline">
            <Letters text="CORNELCA" />
          </span>
          <span className="inline-block w-[0.25em]" />
          <span className="text-ink">
            <Letters text="CLIANSENS" offset={8} />
          </span>
        </h1>

        {/* Portrait */}
        <div
          ref={boxRef}
          className={`absolute bottom-0 left-1/2 z-10 h-[72%] w-[min(96vw,560px)] -translate-x-1/2 cursor-crosshair select-none transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1.25,0.36,1)] sm:h-[70%] lg:h-[76%] ${ready ? 'translate-y-0' : 'translate-y-full'}`}
          style={{ transitionDelay: '250ms' }}
          onPointerEnter={onEnter}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          onClick={onTap}
        >
          <div
            className={`pointer-events-none absolute bottom-0 left-1/2 aspect-square w-[120%] -translate-x-1/2 translate-y-1/3 rounded-full bg-[radial-gradient(circle,rgb(217_101_59/0.35),transparent_60%)] transition-opacity duration-1000 ${hover ? 'opacity-100' : 'opacity-0'}`}
          />
          <div ref={shiftRef} className="relative h-full w-full will-change-transform">
            <img
              src="/profile-cutout.png"
              alt={`Portrait de ${personalInfo.name} ${personalInfo.lastName}`}
              className="absolute inset-0 h-full w-full object-contain object-bottom [filter:grayscale(1)_contrast(1.08)_brightness(1.02)]"
              draggable="false"
            />
            <div
              ref={revealRef}
              className={`photo-reveal absolute inset-0 ${hover ? 'is-on' : ''}`}
              aria-hidden="true"
              style={{ '--r': hover ? '150%' : '0%' }}
            >
              <img
                src="/profile-cutout.png"
                alt=""
                className="absolute inset-0 h-full w-full object-contain object-bottom"
                draggable="false"
              />
            </div>
          </div>
        </div>

        {/* Pastille rotative */}
        <div
          className="absolute right-[6%] top-[38%] z-20 hidden transition-all duration-[1200ms] ease-out-expo md:block lg:right-[24%] lg:top-[34%]"
          style={{
            opacity: ready ? 1 : 0,
            transform: ready ? 'none' : 'scale(0) rotate(-90deg)',
            transitionDelay: '900ms',
          }}
        >
          <a
            href="#work"
            className="group relative grid size-28 place-items-center md:size-32"
            aria-label="Voir mes projets"
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 animate-spin-slow">
              <defs>
                <path id="hero-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text className="fill-ink font-sans text-[9px] font-bold">
                <textPath href="#hero-circle" textLength="236" lengthAdjust="spacing">
                  DÉVELOPPEUR FLUTTER •{' '}
                </textPath>
              </text>
            </svg>
            <span className="grid size-12 place-items-center rounded-full bg-ink text-accent transition-transform duration-500 group-hover:rotate-[-18deg] group-hover:scale-110">
              <StarMark className="size-7" />
            </span>
          </a>
        </div>

        {/* Texte en bas à gauche */}
        <div
          className={`relative z-20 mt-auto bg-[linear-gradient(to_top,white_55%,transparent)] px-5 pb-6 pt-24 md:absolute md:bottom-16 md:left-12 md:max-w-md md:bg-none md:px-0 md:pb-0 md:pt-0 lg:left-24 ${fade(700).className}`}
          style={fade(700).style}
        >
          <p className="mb-2 hidden font-mono text-xs uppercase tracking-[0.2em] text-muted md:block">
            Brazzaville · République du Congo
          </p>
          <h2 className="text-[1.7rem] font-bold leading-tight tracking-tight md:whitespace-nowrap md:text-[1.9rem] lg:text-[2.1rem]">
            Développeur Mobile Flutter
          </h2>
          <p className="mt-3 max-w-[22rem] text-[15px] leading-relaxed text-ink/70 max-md:hidden">
            Je conçois des applications mobiles Flutter, j&apos;intègre des API REST et je gère des
            bases de données — de l&apos;API à l&apos;écran.
          </p>

          <div className="mt-4 flex items-center gap-2 md:hidden">
            <a href="#contact" className="btn-dark px-5 py-3 text-sm font-medium">
              Collaborons <ArrowUpRight className="size-4" strokeWidth={1.8} />
            </a>
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="pill size-11 justify-center"
              >
                <Icon className="size-4" />
              </a>
            ))}
            <button
              aria-label="Télécharger le CV"
              onClick={() => window.print()}
              className="pill size-11 justify-center"
            >
              <FileText className="size-4" strokeWidth={1.8} />
            </button>
          </div>

          <Magnetic className="mt-6 hidden md:inline-block">
            <a href="#contact" className="btn-dark px-6 py-3.5 text-[15px] font-medium">
              Collaborons <ArrowUpRight className="size-4" strokeWidth={1.8} />
            </a>
          </Magnetic>
        </div>

        {/* Réseaux en bas à droite */}
        <div className="absolute bottom-16 right-12 z-20 hidden flex-col items-end gap-3 md:flex lg:right-24 lg:gap-5">
          {socials.map(({ label, href, Icon }, i) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="pill group px-3.5 py-2.5 text-sm font-semibold transition-all duration-[900ms] ease-out-expo hover:border-ink hover:bg-ink hover:text-white md:px-5 md:py-3 md:text-[15px]"
              style={{
                opacity: ready ? 1 : 0,
                transform: ready ? 'none' : 'translateX(40px)',
                transitionDelay: `${900 + i * 120}ms`,
              }}
            >
              <Icon className="size-4 transition-transform duration-500 group-hover:rotate-[-10deg] group-hover:scale-110" />
              {label}
            </a>
          ))}
          <button
            onClick={() => window.print()}
            className="pill group px-3.5 py-2.5 text-sm font-semibold transition-all duration-[900ms] ease-out-expo hover:border-ink hover:bg-ink hover:text-white md:px-5 md:py-3 md:text-[15px]"
            style={{
              opacity: ready ? 1 : 0,
              transform: ready ? 'none' : 'translateX(40px)',
              transitionDelay: `${900 + socials.length * 120}ms`,
            }}
          >
            <FileText className="size-4 transition-transform duration-500 group-hover:rotate-[-10deg] group-hover:scale-110" strokeWidth={1.8} />
            Mon CV
          </button>
        </div>
      </div>

      {/* Menu mobile plein écran */}
      <div
        className={`fixed inset-0 z-[90] flex flex-col justify-center gap-2 bg-ink px-8 text-white transition-[clip-path] duration-700 ease-out-expo lg:hidden ${menu ? '[clip-path:inset(0_0_0%_0)]' : 'pointer-events-none [clip-path:inset(0_0_100%_0)]'}`}
        aria-hidden={!menu}
      >
        {[...navLinks, { label: 'Parlons-en', href: '#contact', accent: true }].map((l, i) => (
          <a
            key={l.label}
            href={l.href}
            onClick={() => setMenu(false)}
            className={`section-title text-[clamp(2.2rem,10vw,3.5rem)] transition-all duration-700 ease-out-expo ${l.accent ? 'text-accent' : ''}`}
            style={{
              opacity: menu ? 1 : 0,
              transform: menu ? 'none' : 'translateY(30px)',
              transitionDelay: menu ? `${200 + i * 70}ms` : '0ms',
            }}
          >
            {l.label}
          </a>
        ))}
      </div>
    </section>
  );
}
