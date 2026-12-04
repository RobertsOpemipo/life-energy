import type { CSSProperties, ReactNode } from 'react';
import { Eyebrow } from '@/components/ui/SectionHeading';

/**
 * Header for the inner pages. Each page sits at a different time of day, so the sun-story from the
 * home page carries on: on load the sun rises along its arc to that page's hour (or a moon and
 * stars come out at night), and the headline slides up from behind a mask.
 */

const day: { until: number; label: string; rgb: string }[] = [
  { until: 6, label: 'Night', rgb: '226 232 240' },
  { until: 9, label: 'Morning', rgb: '255 170 70' },
  { until: 11.5, label: 'Late morning', rgb: '255 200 90' },
  { until: 14, label: 'Midday', rgb: '255 222 120' },
  { until: 16.5, label: 'Afternoon', rgb: '255 196 92' },
  { until: 18, label: 'Golden hour', rgb: '255 150 60' },
  { until: 19.5, label: 'Sunset', rgb: '244 108 70' },
  { until: 24, label: 'Night', rgb: '226 232 240' },
];

const stars = Array.from({ length: 22 }, (_, i) => {
  const r = (n: number) => {
    const v = Math.sin(i * 91.7 + n * 47.3) * 9631.17;
    return v - Math.floor(v);
  };
  return { x: Math.round(r(1) * 1000) / 10, y: Math.round(r(2) * 700) / 10, o: Math.round((0.3 + r(3) * 0.6) * 100) / 100, td: -Math.round(r(4) * 50) / 10 };
});

export default function PageHeader({
  eyebrow,
  title,
  description,
  time = '12:30',
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  /** The page's time of day, e.g. "08:00". Sets the sun's position, colour and label. */
  time?: string;
}) {
  const [h, m] = time.split(':').map(Number);
  const hour = h + (m || 0) / 60;
  const { label, rgb } = day.find((d) => hour < d.until) ?? day[day.length - 1];
  const night = label === 'Night';
  // 06:00 sits on the left horizon, 12:30 at the top, 19:00 on the right horizon.
  const t = Math.min(1, Math.max(0, (hour - 6) / 13));
  const rot = night ? -55 : -180 * (1 - t); // the moon sits high on the right, clear of the title

  return (
    <section className="px-3 pt-2 sm:px-4">
      <div
        className="relative isolate overflow-clip rounded-[2rem] bg-forest px-6 py-20 text-white sm:px-12 sm:py-28"
        style={{ '--sun': rgb } as CSSProperties}
      >
        <div className="pointer-events-none absolute -bottom-32 left-1/3 -z-10 h-72 w-72 rounded-full bg-leaf/40 blur-3xl" />
        {night && (
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            {stars.map((s, i) => (
              <span
                key={i}
                className="night-star absolute h-[2px] w-[2px] rounded-full bg-white"
                style={{ left: `${s.x}%`, top: `${s.y}%`, opacity: s.o, ['--td' as string]: `${s.td}s` }}
              />
            ))}
          </div>
        )}

        {/* Sun (or moon) on its arc over a row of panels */}
        <div aria-hidden className="pointer-events-none absolute -bottom-px right-[3%] -z-10 aspect-[2/1] w-[min(620px,78%)] opacity-50 sm:opacity-100 lg:w-[min(620px,50%)]">
          <svg viewBox="0 0 200 100" className="absolute inset-0 h-full w-full overflow-visible">
            <path d="M10 100 A90 90 0 0 1 190 100" fill="none" stroke="white" strokeOpacity="0.18" strokeWidth="0.6" strokeDasharray="1.5 2.5" />
          </svg>
          <div className="dial-arm absolute bottom-0 left-1/2 h-0 w-[45%] origin-left" style={{ rotate: `${rot}deg` }}>
            <div className="absolute right-0 top-0 -translate-y-1/2 translate-x-1/2">
              <div className="header-sun-glow absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full" />
              {night ? (
                <div className="relative h-12 w-12 rounded-full shadow-[inset_-10px_5px_0_0_#f3ecd2] [filter:drop-shadow(0_0_18px_rgb(243_236_210/0.45))] sm:h-14 sm:w-14" />
              ) : (
                <div className="relative h-12 w-12 rounded-full bg-[rgb(var(--sun))] shadow-[0_0_40px_rgb(var(--sun)/0.8)] sm:h-14 sm:w-14" />
              )}
            </div>
          </div>
          {/* panel silhouettes on the horizon */}
          <svg viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[7%] w-full text-night/70">
            <rect x="0" y="13" width="200" height="1" fill="currentColor" />
            {Array.from({ length: 9 }, (_, i) => (
              <g key={i} transform={`translate(${6 + i * 21.5} 0)`} fill="currentColor">
                <polygon points="0,12 4,3 18,3 14,12" />
                <rect x="8" y="10" width="1" height="4" />
              </g>
            ))}
          </svg>
        </div>

        <span className="hero-in absolute right-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs backdrop-blur sm:right-8 sm:top-8" style={{ '--d': 600 } as CSSProperties}>
          <span className="font-mono font-semibold tabular-nums">{time}</span>
          <span className="uppercase tracking-[0.16em] text-white/60">{label}</span>
        </span>

        <div className="relative mx-auto max-w-6xl">
          <div className="hero-in" style={{ '--d': 100 } as CSSProperties}>
            <Eyebrow tone="dark">{eyebrow}</Eyebrow>
          </div>
          <h1 className="title-reveal mt-5 max-w-3xl text-5xl font-semibold leading-[1.02] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            <span>{title}</span>
          </h1>
          {description && (
            <p className="hero-in mt-6 max-w-xl text-lg leading-relaxed text-white/65" style={{ '--d': 450 } as CSSProperties}>
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
