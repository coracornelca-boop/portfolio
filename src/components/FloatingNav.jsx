import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { StarMark } from './ui';

const items = [
  { label: 'Projets', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Expérience', href: '#experience' },
  { label: 'Compétences', href: '#skills', highlight: true },
  { label: 'Contact', href: '#contact' },
];

/** Barre de navigation en pilule qui descend du haut après le hero. */
export default function FloatingNav() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 0.85 * window.innerHeight);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      aria-label="Navigation rapide"
      aria-hidden={!visible}
      className={`fixed inset-x-0 top-4 z-50 mx-auto flex w-fit max-w-[calc(100%-2rem)] items-center gap-1 rounded-full border border-white/10 bg-ink/85 p-1.5 text-white shadow-2xl backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)] ${visible ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-20 opacity-0'}`}
    >
      <a
        href="#top"
        tabIndex={visible ? 0 : -1}
        className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 text-accent"
        aria-label="Retour en haut"
      >
        <StarMark className="size-5" />
      </a>
      <div className="flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((l) => (
          <a
            key={l.href}
            href={l.href}
            tabIndex={visible ? 0 : -1}
            className={`whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition hover:bg-white/10 md:px-4 ${l.highlight ? 'text-accent hover:text-accent' : 'text-white/70 hover:text-white'}`}
          >
            {l.label}
          </a>
        ))}
      </div>
      <a
        href="#message"
        tabIndex={visible ? 0 : -1}
        className="hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-ink sm:flex"
      >
        Écrire <ArrowUpRight className="size-3.5" strokeWidth={1.8} />
      </a>
    </nav>
  );
}
