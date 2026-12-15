import { useRef, useState } from 'react';
import { experiences } from '../data';
import { experienceImages } from '../content';
import { useSpringTranslate } from '../spring';
import { Reveal, SectionTitle } from './ui';

export default function Experience() {
  const frameRef = useRef(null);
  const floatRef = useRef(null);
  const float = useSpringTranslate(floatRef, { stiffness: 180, damping: 20 });
  const [active, setActive] = useState(null);
  const [shown, setShown] = useState(null); // garde la dernière image pendant le fondu de sortie

  const enter = (id) => {
    setActive(id);
    setShown(id);
  };

  const image = shown != null ? experienceImages[shown] : null;
  const visible = active != null && experienceImages[active];

  return (
    <section id="experience" className="relative px-3 md:px-6">
      <div
        ref={frameRef}
        className="frame relative mx-auto max-w-[1280px] overflow-hidden bg-ink-soft px-5 pb-16 pt-16 text-white md:px-16 md:pb-24 md:pt-24"
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse') return;
          const r = frameRef.current.getBoundingClientRect();
          float.set(e.clientX - r.left, e.clientY - r.top);
        }}
      >
        <p
          aria-hidden="true"
          className="ghost-title absolute left-6 top-8 text-[clamp(4rem,14vw,11.5rem)] text-white/[0.035] md:left-16"
        >
          Expérience
        </p>

        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <SectionTitle text="/EXPÉRIENCE" className="text-[clamp(2.4rem,6.5vw,5rem)]" />
          <p className="text-lg text-white/80 md:text-2xl">{experiences.length} missions récentes</p>
        </div>

        <ul className="relative mt-12 md:mt-16" onPointerLeave={() => setActive(null)}>
          {experiences.map((e, i) => (
            <Reveal
              as="li"
              key={e.id}
              delay={i * 90}
              onPointerEnter={() => enter(e.id)}
              className="group flex flex-col gap-2 border-b border-white/10 px-2 py-7 hover:bg-white/[0.03] md:flex-row md:items-center md:justify-between md:px-4 md:py-9"
            >
              <div className="transition-transform duration-500 ease-out-expo group-hover:translate-x-3">
                <p className="text-xl font-medium md:text-2xl">{e.company}</p>
                <p className="mt-1.5 text-lg text-white/55 md:text-xl">{e.role}</p>
              </div>
              <p className="shrink-0 text-base text-white/55 transition-colors group-hover:text-white md:text-xl">
                {e.period}
              </p>
            </Reveal>
          ))}
        </ul>

        {/* Image qui suit le curseur au survol d'une expérience */}
        <div ref={floatRef} className="pointer-events-none absolute left-0 top-0 z-10 hidden md:block">
          <div
            className={`relative -ml-24 -mt-36 aspect-[4/3] w-[220px] overflow-hidden rounded-md border-4 border-white/90 shadow-2xl grayscale transition-all duration-500 ease-[cubic-bezier(0.34,1.5,0.64,1)] ${image?.logo ? 'bg-white' : 'bg-ink'} ${visible ? 'rotate-[-4deg] scale-100 opacity-100' : 'rotate-[-12deg] scale-[0.6] opacity-0'}`}
          >
            {image && (
              <img
                src={image.src}
                alt=""
                className={`absolute inset-0 h-full w-full ${image.logo ? 'object-contain p-5' : 'object-cover'}`}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
