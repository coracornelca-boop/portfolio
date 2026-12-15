import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { services } from '../content';
import { SectionTitle } from './ui';

export default function Services() {
  const [open, setOpen] = useState(0);

  return (
    <section id="services" className="relative mx-auto max-w-[1280px] px-5 py-24 md:px-16 md:py-36">
      <SectionTitle
        text="/SERVICES"
        className="text-[clamp(2.4rem,6.5vw,5rem)] drop-shadow-[0_2px_20px_rgb(255_255_255/0.6)]"
      />

      <div className="mt-12 md:mt-20">
        {services.map((s, i) => {
          const isOpen = open === i;
          return (
            <div
              key={s.title}
              className="relative cursor-pointer"
              role="button"
              tabIndex={0}
              aria-expanded={isOpen}
              onClick={() => setOpen(i)}
              onMouseEnter={() => setOpen(i)}
              onFocus={() => setOpen(i)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setOpen(i);
                }
              }}
            >
              <div
                className={`relative transition-all duration-500 ease-out-expo ${
                  isOpen
                    ? 'rounded-lg bg-ink-soft px-5 py-9 text-white shadow-[0_30px_60px_-25px_rgb(0_0_0/0.6)] md:px-7 md:py-14'
                    : 'border-b border-ink/15 px-5 py-8 md:px-7 md:py-11'
                }`}
              >
                <div className="flex items-center justify-between gap-6">
                  <div className="min-w-0">
                    <h3
                      className={`section-title text-[clamp(1.9rem,5.4vw,4.2rem)] ${isOpen ? 'lg:max-w-[56%]' : ''}`}
                    >
                      {s.title}
                    </h3>
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out-expo ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-md pt-5 text-[17px] leading-relaxed text-white/70">
                          {s.text}
                        </p>
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0">
                    {isOpen ? (
                      <X className="size-9 md:size-11" strokeWidth={1.6} />
                    ) : (
                      <ArrowUpRight className="size-9 md:size-11" strokeWidth={1.8} />
                    )}
                  </span>
                </div>

                <div
                  className={`pointer-events-none absolute -top-16 right-[18%] hidden aspect-[3/2] w-[300px] overflow-hidden rounded-md border-[6px] border-white bg-white shadow-2xl transition-all duration-500 ease-out-expo lg:block ${isOpen ? 'translate-y-0 rotate-[-4deg] scale-100 opacity-100' : 'translate-y-10 rotate-[-12deg] scale-90 opacity-0'}`}
                >
                  <img src={s.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
