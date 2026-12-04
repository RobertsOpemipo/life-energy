import Reveal from '@/components/ui/Reveal';

/**
 * A "time of day" chapter marker between home sections, so the page reads as one day with solar
 * power, from sunrise in the hero to night in the footer. The dial shows where the sun is.
 */
export default function DayMarker({ time, label, caption }: { time: string; label: string; caption: string }) {
  const [h, m] = time.split(':').map(Number);
  const hour = h + m / 60;
  const night = hour < 6 || hour > 19;
  // 06:00 → left horizon, 12:30 → top, 19:00 → right horizon.
  const t = Math.min(1, Math.max(0, (hour - 6) / 13));
  const angle = Math.PI * (1 - t);
  const cx = 24 + Math.cos(angle) * 18;
  const cy = 24 - Math.sin(angle) * 18;

  return (
    <Reveal className="day-marker mx-auto flex max-w-7xl items-center gap-4 px-4 pt-20 pb-10 sm:px-8 sm:pt-28 sm:pb-12">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-ink/15" />
      <div className="flex items-center gap-3 rounded-full border border-ink/10 bg-surface/70 py-1.5 pl-2 pr-4 backdrop-blur">
        <svg viewBox="0 0 48 28" className="h-7 w-12 shrink-0" aria-hidden>
          <path d="M6 24 A18 18 0 0 1 42 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 3" className="text-ink/25" />
          <line x1="2" y1="24" x2="46" y2="24" stroke="currentColor" strokeWidth="1.5" className="text-ink/25" />
          {night ? (
            <g className="text-leaf">
              <circle cx="24" cy="12" r="6" fill="currentColor" />
              <circle cx="27" cy="10" r="5.5" className="fill-surface" />
            </g>
          ) : (
            <circle cx={cx} cy={cy} r="4.5" className="fill-sun" />
          )}
        </svg>
        <span className="font-mono text-xs font-semibold tabular-nums text-ink">{time}</span>
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf">{label}</span>
        <span className="hidden text-sm text-ink/55 md:inline">· {caption}</span>
      </div>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-ink/15" />
    </Reveal>
  );
}
