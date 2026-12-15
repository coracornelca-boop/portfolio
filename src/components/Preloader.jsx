import { useEffect, useState } from 'react';
import { StarMark } from './ui';

const DURATION = 1600;

export default function Preloader({ firstName, onDone }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  // Compteur 0 → 100
  useEffect(() => {
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / DURATION, 1);
      setProgress(Math.round(100 * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setLeaving(true);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Sortie : le rideau se relève, puis on démonte
  useEffect(() => {
    if (!leaving) return undefined;
    onDone?.();
    return undefined;
  }, [leaving, onDone]);

  const entered = progress > 3;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink text-white transition-[clip-path] duration-[900ms] ease-out-expo"
      style={{ clipPath: leaving ? 'inset(0 0 100% 0)' : 'inset(0 0 0% 0)', pointerEvents: leaving ? 'none' : 'auto' }}
      aria-hidden="true"
    >
      <div
        className="transition-all duration-700 ease-out-expo"
        style={{ opacity: entered ? 1 : 0, transform: entered ? 'none' : 'translateY(30px) rotate(-12deg)' }}
      >
        <StarMark className="size-14 text-accent" />
      </div>
      <div className="mt-6 h-8 overflow-hidden font-display text-2xl font-semibold tracking-tight">
        <p
          className="transition-all duration-700 ease-out-expo"
          style={{ opacity: entered ? 1 : 0, transform: entered ? 'none' : 'translateY(30px)' }}
        >
          Bonjour
        </p>
      </div>
      <p className="mt-2 text-sm text-white/40">moi c&apos;est {firstName}</p>
      <p className="absolute bottom-8 right-8 font-display text-[18vw] font-bold leading-none tracking-tighter text-white/[0.06] md:text-[12vw]">
        {progress}
      </p>
      <div className="absolute bottom-0 left-0 h-[3px] bg-accent" style={{ width: `${progress}%` }} />
    </div>
  );
}
