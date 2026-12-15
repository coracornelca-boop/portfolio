import { FileText } from 'lucide-react';
import { education, languages, personalInfo } from '../data';
import { skillTiles, terminalLine } from '../content';
import { Reveal, StarMark } from './ui';

export default function Skills() {
  return (
    <section id="skills" className="relative px-3 py-24 md:px-6 md:py-32">
      <div className="frame relative mx-auto max-w-[1280px] overflow-hidden bg-code px-5 py-16 text-white md:px-16 md:py-24">
        {/* Grille + halo orange */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
        />
        <div
          aria-hidden="true"
          className="absolute -right-40 -top-40 size-[520px] rounded-full bg-accent/25 blur-[120px]"
        />
        {/* Terminal défilant en filigrane */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 top-1/2 overflow-hidden opacity-[0.07]"
        >
          <div className="flex w-max animate-marquee flex-col font-mono text-sm leading-8 [--marquee-duration:60s]">
            {[0, 1, 2].map((i) => (
              <p key={i} className="whitespace-nowrap">
                {terminalLine}   {terminalLine}
              </p>
            ))}
          </div>
        </div>

        <div className="relative grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-white/70">
                <span className="size-2 animate-pulse rounded-full bg-accent" />
                /COMPÉTENCES · stack du moment
              </p>
            </Reveal>
            <Reveal delay={100}>
              <h2
                className="glitch mt-6 font-display text-[clamp(2.6rem,7vw,5.6rem)] font-bold uppercase leading-[0.9] tracking-tight"
                data-text="De l'API à l'écran"
              >
                De l&apos;API à l&apos;écran
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
                Diplômé en génie logiciel et certifié Laravel, je conçois des interfaces Flutter
                modernes, j&apos;intègre des API REST et je gère des bases de données. Autonome,
                rigoureux, j&apos;aime livrer des applications qui tiennent en production.
              </p>
            </Reveal>
            <Reveal delay={300} className="mt-10 flex flex-wrap items-center gap-5">
              <button
                onClick={() => window.print()}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-accent px-8 py-4 text-lg font-bold text-white shadow-[0_0_0_6px_rgb(217_101_59/0.2),0_20px_50px_-15px_rgb(217_101_59/0.7)] transition hover:scale-[1.03]"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                Télécharger mon CV
                <FileText className="size-5 transition-transform group-hover:rotate-6" strokeWidth={1.8} />
              </button>
              <p className="font-mono text-sm text-white/50">
                Français · Anglais · Lingala
              </p>
            </Reveal>

            <div className="mt-12 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {skillTiles.map((t, i) => (
                <Reveal key={t.name} delay={i * 70}>
                  <div className="group rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-accent/50 hover:bg-white/[0.06]">
                    <p className="font-mono text-[11px] text-white/35">
                      {String(i + 1).padStart(2, '0')} · {t.tag}
                    </p>
                    <p className="mt-1 text-sm font-semibold">{t.name}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={150}>
            <div className="rounded-3xl border border-white/10 bg-code-panel/80 p-5 backdrop-blur md:p-7">
              <div className="flex items-center justify-between">
                <p className="text-lg font-bold">Formation</p>
                <p className="font-mono text-xs text-white/40">{education.length} diplômes</p>
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-xl border border-dashed border-accent/40 px-3 py-3">
                <StarMark className="size-6 text-accent" />
                <div className="flex-1">
                  <p className="font-semibold">
                    {personalInfo.name} {personalInfo.lastName}
                  </p>
                  <p className="text-xs text-white/40">{personalInfo.title}</p>
                </div>
              </div>

              <ol className="mt-3 space-y-1.5">
                {education.map((e) => (
                  <li
                    key={e.degree}
                    className="flex items-start justify-between gap-4 rounded-xl px-3 py-3 transition hover:bg-white/[0.04]"
                  >
                    <div>
                      <p className="text-sm font-semibold">{e.degree}</p>
                      <p className="mt-0.5 text-xs text-white/40">{e.school}</p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-accent">{e.period}</span>
                  </li>
                ))}
              </ol>

              <p className="mt-6 font-mono text-xs text-white/40">Langues</p>
              <ul className="mt-3 space-y-3">
                {languages.map((l) => (
                  <li key={l.name}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold">{l.name}</span>
                      <span className="text-xs text-white/40">{l.label}</span>
                    </div>
                    <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-accent" style={{ width: `${l.level}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
