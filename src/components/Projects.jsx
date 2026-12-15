import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data';
import { projectMeta } from '../content';
import { useSpringTranslate } from '../spring';
import { Reveal, SectionTitle } from './ui';

const tabs = [
  { id: 'all', label: 'Tous' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'web', label: 'Web' },
];

const VISIBLE = 4;

function Card({ project, delay, onHover }) {
  const meta = projectMeta[project.id];
  const live = project.status === 'production';

  const media = (
    <div className={`relative aspect-[3/2] overflow-hidden rounded-xl ${meta.logo ? 'bg-white' : 'bg-ink'}`}>
      <img
        src={meta.image}
        alt={project.title}
        loading="lazy"
        className={`absolute inset-0 h-full w-full transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.06] ${meta.logo ? 'object-contain p-12 md:p-14' : 'object-cover'}`}
      />
      <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-ink shadow-sm">
        {live ? 'En production' : 'En développement'}
      </span>
      {project.link && (
        <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 scale-0 place-items-center rounded-full bg-white text-ink shadow-xl transition-transform duration-500 ease-out-expo group-hover:scale-100 md:hidden">
          <ArrowUpRight className="size-6" strokeWidth={1.8} />
        </span>
      )}
    </div>
  );

  const body = (
    <div className="px-2 pb-3 pt-5 md:px-3">
      <h3 className="text-xl font-medium leading-snug tracking-tight md:text-[1.6rem]">
        {project.title}
      </h3>
      <p className="mt-2 line-clamp-2 text-[15px] text-muted">{project.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.slice(0, 4).map((t) => (
          <span key={t} className="pill px-4 py-1.5 text-sm font-medium text-ink/80">
            {t}
          </span>
        ))}
      </div>
      {!project.link && (
        <p className="mt-4 font-mono text-xs text-muted">{project.linkLabel}</p>
      )}
    </div>
  );

  return (
    <Reveal
      as="article"
      delay={delay}
      className="group rounded-2xl bg-mist/60 p-2.5 shadow-[0_20px_50px_-30px_rgb(0_0_0/0.3)] md:p-3"
    >
      {project.link ? (
        <a
          href={project.link}
          target="_blank"
          rel="noreferrer"
          className="block md:cursor-none"
          onMouseEnter={() => onHover(true)}
          onMouseLeave={() => onHover(false)}
        >
          {media}
          {body}
        </a>
      ) : (
        <div>
          {media}
          {body}
        </div>
      )}
    </Reveal>
  );
}

export default function Projects() {
  const [tab, setTab] = useState('all');
  const [expanded, setExpanded] = useState(false);
  const [cursorOn, setCursorOn] = useState(false);
  const cursorRef = useRef(null);
  const cursor = useSpringTranslate(cursorRef, { stiffness: 300, damping: 28 });
  const tabRefs = useRef({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  // Le rond « Voir » suit la souris avec un effet ressort
  useEffect(() => {
    const move = (e) => cursor.set(e.clientX, e.clientY);
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, [cursor]);

  // La pastille noire du filtre glisse d'un onglet à l'autre
  useLayoutEffect(() => {
    const el = tabRefs.current[tab];
    if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
  }, [tab]);

  const filtered = projects.filter((p) => tab === 'all' || projectMeta[p.id].kind === tab);
  const shown = expanded ? filtered : filtered.slice(0, VISIBLE);

  return (
    <section id="work" className="relative px-3 md:px-6">
      <div className="frame relative mx-auto max-w-[1280px] overflow-hidden bg-paper px-5 pb-16 pt-14 md:px-16 md:pb-24 md:pt-20">
        <div className="relative text-center">
          <p
            aria-hidden="true"
            className="ghost-title absolute inset-x-0 -top-4 text-[clamp(4rem,15vw,12rem)] text-ink/[0.045] md:-top-10"
          >
            Portfolio
          </p>
          <SectionTitle text="/PROJETS CHOISIS" className="relative text-[clamp(2.4rem,6.5vw,5rem)]" />
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 md:mt-20">
          <div className="relative flex gap-1 rounded-full bg-mist p-1" role="tablist">
            <span
              aria-hidden="true"
              className="absolute bottom-1 top-1 rounded-full bg-ink transition-[left,width] duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)]"
              style={{ left: indicator.left, width: indicator.width }}
            />
            {tabs.map((t) => (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[t.id] = el;
                }}
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => {
                  setTab(t.id);
                  setExpanded(false);
                }}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors md:text-[15px] ${tab === t.id ? 'text-white' : 'text-ink/70 hover:text-ink'}`}
              >
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>
          {filtered.length > VISIBLE && (
            <button
              onClick={() => setExpanded((v) => !v)}
              className="pill px-5 py-3 text-[15px] font-semibold transition hover:bg-ink hover:text-white"
            >
              {expanded ? 'Voir moins' : `Voir tout (${filtered.length})`}
              <ArrowUpRight
                className={`size-4 transition-transform duration-300 ${expanded ? 'rotate-90' : ''}`}
                strokeWidth={1.8}
              />
            </button>
          )}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-10">
          {shown.map((p, i) => (
            <Card key={p.id} project={p} delay={(i % 2) * 120} onHover={setCursorOn} />
          ))}
        </div>

        <div
          ref={cursorRef}
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
        >
          <div
            className={`grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-sm font-bold text-ink shadow-2xl transition-[scale,opacity] duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)] ${cursorOn ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}
          >
            <span className="flex items-center gap-1">
              Voir <ArrowUpRight className="size-4" strokeWidth={1.8} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
