import { marqueeStack } from '../content';
import { StarMark } from './ui';

function Group({ hidden }) {
  // La liste est répétée deux fois par groupe pour couvrir les grands écrans
  const items = [...marqueeStack, ...marqueeStack];
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {items.map((label, i) => (
        <span
          key={`${label}-${i}`}
          className="flex items-center gap-8 px-4 font-display text-2xl font-semibold uppercase tracking-tight md:text-4xl"
        >
          {label}
          <StarMark className="size-6 text-accent md:size-7" />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div
      className="relative my-10 -rotate-[1.2deg] overflow-hidden bg-ink py-4 text-white shadow-2xl md:my-16 md:py-5"
      aria-label="Stack technique"
    >
      <div className="flex w-max animate-marquee [--marquee-duration:45s] hover:[animation-play-state:paused]">
        <Group hidden={false} />
        <Group hidden />
      </div>
    </div>
  );
}
