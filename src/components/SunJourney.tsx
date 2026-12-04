'use client';

import { useEffect, useRef } from 'react';

/**
 * A sun that crosses the page behind the home sections as you scroll: it rises just after the
 * hero, peaks halfway down and sets as the footer arrives, shifting from dawn amber through
 * midday gold to sunset red. Purely decorative; it sits behind the content (see page.tsx).
 */
const stops: [number, [number, number, number]][] = [
  [0, [255, 158, 46]], // dawn amber
  [0.45, [255, 214, 102]], // midday gold
  [0.75, [255, 150, 54]], // golden hour
  [1, [232, 84, 58]], // sunset red
];

function colourAt(p: number) {
  for (let i = 1; i < stops.length; i++) {
    const [p1, c1] = stops[i];
    const [p0, c0] = stops[i - 1];
    if (p <= p1) {
      const k = (p - p0) / (p1 - p0);
      return c0.map((v, j) => Math.round(v + (c1[j] - v) * k)).join(' ');
    }
  }
  return stops[stops.length - 1][1].join(' ');
}

// Sky tint over the page background for each time of day: [progress, rgb, strength].
const sky: [number, [number, number, number], number][] = [
  [0, [255, 205, 160], 0.34], // dawn peach
  [0.3, [255, 236, 190], 0.2], // morning
  [0.5, [255, 246, 214], 0.12], // midday
  [0.72, [255, 196, 112], 0.28], // golden hour
  [0.88, [238, 136, 118], 0.28], // sunset rose
  [1, [32, 66, 74], 0.3], // dusk, handing over to the night footer
];

function skyAt(p: number): [string, number] {
  for (let i = 1; i < sky.length; i++) {
    const [p1, c1, a1] = sky[i];
    const [p0, c0, a0] = sky[i - 1];
    if (p <= p1) {
      const k = (p - p0) / (p1 - p0);
      return [c0.map((v, j) => Math.round(v + (c1[j] - v) * k)).join(' '), a0 + (a1 - a0) * k];
    }
  }
  const last = sky[sky.length - 1];
  return [last[1].join(' '), last[2]];
}

export default function SunJourney({ trackId }: { trackId: string }) {
  const sunRef = useRef<HTMLDivElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sun = sunRef.current;
    const tint = skyRef.current;
    const track = document.getElementById(trackId);
    if (!sun || !tint || !track) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const rect = track.getBoundingClientRect();
      // 0 when the track's top reaches the viewport bottom, 1 when its bottom reaches the viewport bottom.
      const span = Math.max(rect.height - vh * 0.25, 1);
      const p = Math.min(1, Math.max(0, (vh - rect.top - vh * 0.6) / span));
      const x = vw * (0.12 + 0.76 * p);
      const y = vh * (0.9 - 0.55 * Math.sin(Math.PI * p)); // stays below the navbar at its peak
      // Fade in as it rises, out as it sets below the horizon.
      const fade = Math.min(1, p / 0.06, (1 - p) / 0.08);
      sun.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      sun.style.opacity = String(Math.max(0, fade));
      sun.style.setProperty('--sun', colourAt(p));
      // The tint only shows once the hero has scrolled away, and fades as the footer arrives.
      const [rgb, a] = skyAt(p);
      const enter = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.8)));
      const leave = Math.min(1, Math.max(0, rect.bottom / (vh * 0.9)));
      tint.style.setProperty('--sky', rgb);
      tint.style.setProperty('--sky-a', String(a * Math.min(enter, leave)));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [trackId]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div ref={skyRef} className="sky-tint absolute inset-0" />
      <div ref={sunRef} className="absolute left-0 top-0 opacity-0 will-change-transform" style={{ '--sun': '255 158 46' } as React.CSSProperties}>
        <div className="sun-glow absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full" />
        <svg viewBox="-100 -100 200 200" className="sun-rays relative h-52 w-52 sm:h-64 sm:w-64">
          {Array.from({ length: 16 }, (_, i) => (
            <rect
              key={i}
              x={-2}
              y={-96}
              width={4}
              height={i % 2 ? 18 : 28}
              rx={2}
              transform={`rotate(${i * 22.5})`}
              fill="rgb(var(--sun))"
            />
          ))}
          <circle r={44} fill="rgb(var(--sun))" />
          <circle r={58} fill="none" stroke="rgb(var(--sun))" strokeWidth={1.5} strokeDasharray="2 6" />
        </svg>
      </div>
    </div>
  );
}
