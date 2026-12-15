import { ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data';
import { GithubIcon, LinkedinIcon, Magnetic, Reveal, StarMark, TiktokIcon } from './ui';

export default function Contact() {
  const year = new Date().getFullYear();
  const whatsapp = `https://wa.me/${personalInfo.phone.replace(/\s/g, '').replace('+', '')}`;

  const socials = [
    { label: 'TikTok', href: personalInfo.tiktok, Icon: TiktokIcon },
    { label: 'LinkedIn', href: personalInfo.linkedin, Icon: LinkedinIcon },
    { label: 'GitHub', href: personalInfo.github, Icon: GithubIcon },
  ];

  return (
    <section id="contact" className="relative px-3 pb-6 pt-10 md:px-6">
      <div className="mx-auto max-w-[1380px] rounded-[14px] border border-white/50 bg-white/55 px-5 py-20 text-center shadow-[0_40px_100px_-40px_rgb(0_0_0/0.35)] backdrop-blur-xl md:px-16 md:py-32">
        <Reveal>
          <span className="pill px-3.5 py-2 text-[13px] font-medium md:text-sm">
            <span className="size-2.5 animate-pulse-dot rounded-full bg-ok" />
            <span className="max-sm:hidden">Disponible pour de nouveaux projets</span>
            <span className="sm:hidden">Disponible</span>
          </span>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mx-auto mt-8 max-w-4xl text-[clamp(2.4rem,7vw,5.5rem)] font-bold uppercase leading-[0.95] tracking-[-0.04em]">
            Un projet en tête ?
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink/70 md:text-xl">
            Ensemble, on peut créer une application claire et utile. Écris-moi un message ou
            contacte-moi directement : on en parle quand tu veux.
          </p>
        </Reveal>
        <Reveal delay={300} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Magnetic>
            <a
              href={`mailto:${personalInfo.email}`}
              className="btn-dark px-7 py-4 text-base font-semibold"
            >
              Me contacter <ArrowUpRight className="size-4" strokeWidth={1.8} />
            </a>
          </Magnetic>
          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="pill px-7 py-4 text-base font-semibold transition hover:bg-ink hover:text-white"
          >
            Écrire sur WhatsApp
          </a>
        </Reveal>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-3 md:mt-24 md:gap-8">
          <span className="inline-flex items-center gap-3 rounded-full bg-ink py-1.5 pl-1.5 pr-5 text-[15px] font-semibold text-white shadow-xl">
            <span className="relative size-9 overflow-hidden rounded-full">
              <img
                src="/profile.png"
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            </span>
            {personalInfo.name} {personalInfo.lastName}
          </span>
          {socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="pill group px-5 py-3 text-[15px] font-semibold transition hover:-translate-y-1 hover:border-ink"
            >
              <Icon className="size-4 transition-transform group-hover:scale-110" />
              {label}
            </a>
          ))}
        </div>
      </div>

      <footer className="mx-auto mt-6 flex max-w-[1380px] flex-wrap items-center justify-between gap-4 px-2 pb-4 text-sm font-medium text-ink/70">
        <p>
          © {year} {personalInfo.name} {personalInfo.lastName} · {personalInfo.title}
        </p>
        <p className="flex items-center gap-2">
          Codé avec <StarMark className="size-4 text-accent" /> à Brazzaville
        </p>
        <a href="#top" className="inline-flex items-center gap-1.5 hover:text-ink">
          Retour en haut <ArrowUpRight className="size-3.5 -rotate-45" strokeWidth={1.8} />
        </a>
      </footer>
    </section>
  );
}
