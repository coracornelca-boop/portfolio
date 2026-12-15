import { useState } from 'react';
import { Globe, Mail, MapPin, Send, Smartphone } from 'lucide-react';
import { personalInfo } from '../data';
import { SectionTitle } from './ui';

const inputClass =
  'mt-1.5 w-full rounded-xl border border-line bg-mist/60 px-4 py-3 text-[15px] outline-none transition placeholder:text-muted/60 focus:border-ink focus:bg-white';

export default function Message() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || 'Contact depuis portfolio');
    const body = encodeURIComponent(`Nom: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const whatsapp = `https://wa.me/${personalInfo.phone.replace(/\s/g, '').replace('+', '')}`;

  const infos = [
    { Icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { Icon: Smartphone, label: 'WhatsApp et téléphone', value: personalInfo.phone, href: whatsapp },
    { Icon: MapPin, label: 'Adresse', value: personalInfo.address },
    {
      Icon: Globe,
      label: 'Projet en production',
      value: 'eic-manager.servepics.com',
      href: personalInfo.projectUrl,
    },
  ];

  return (
    <section id="message" className="relative px-3 py-24 md:px-6 md:py-32">
      <div className="mx-auto max-w-[1280px] rounded-[14px] border border-white/60 bg-white/65 px-5 py-14 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.3)] backdrop-blur-2xl md:px-14 md:py-20">
        <div>
          <SectionTitle text="/ÉCRIS-MOI" className="text-[clamp(2.4rem,6.5vw,5rem)]" />
          <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-ink/70">
            Un emploi, une mission freelance ou un projet d&apos;application : décris-moi ton besoin
            en quelques lignes, je te réponds rapidement.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          <form
            onSubmit={onSubmit}
            className="rounded-3xl bg-white p-5 shadow-[0_20px_50px_-30px_rgb(0_0_0/0.35)] md:p-7"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm font-semibold" htmlFor="contact-name">
                Nom
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Jean Dupont"
                  value={form.name}
                  onChange={onChange}
                  className={inputClass}
                />
              </label>
              <label className="block text-sm font-semibold" htmlFor="contact-email-input">
                Email
                <input
                  id="contact-email-input"
                  name="email"
                  type="email"
                  required
                  placeholder="jean@example.com"
                  value={form.email}
                  onChange={onChange}
                  className={inputClass}
                />
              </label>
            </div>
            <label className="mt-4 block text-sm font-semibold" htmlFor="contact-subject">
              Sujet
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Emploi, freelance"
                value={form.subject}
                onChange={onChange}
                className={inputClass}
              />
            </label>
            <label className="mt-4 block text-sm font-semibold" htmlFor="contact-message">
              Message
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                placeholder="Votre projet ou votre proposition"
                value={form.message}
                onChange={onChange}
                className={`${inputClass} resize-y`}
              />
            </label>
            <button
              id="contact-submit-btn"
              type="submit"
              className="btn-dark mt-6 w-full justify-center px-7 py-4 text-base font-semibold transition-transform hover:-translate-y-0.5"
            >
              {sent ? (
                'Messagerie ouverte'
              ) : (
                <>
                  Envoyer le message <Send className="size-4" strokeWidth={1.8} />
                </>
              )}
            </button>
          </form>

          <div className="grid content-start gap-3 rounded-3xl border border-dashed border-ink/15 p-5 md:p-7">
            {infos.map(({ Icon, label, value, href }) => {
              const content = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-white">
                    <Icon className="size-[18px]" strokeWidth={1.6} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wide text-muted">
                      {label}
                    </span>
                    <span className="block break-words text-[15px] font-semibold">{value}</span>
                  </span>
                </>
              );
              const cls =
                'flex items-center gap-4 rounded-2xl bg-white p-4 shadow-[0_20px_50px_-35px_rgb(0_0_0/0.4)] transition';
              return href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className={`${cls} hover:-translate-y-0.5`}
                >
                  {content}
                </a>
              ) : (
                <div key={label} className={cls}>
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
