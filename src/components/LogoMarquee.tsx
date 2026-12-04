const partners = [
  { name: 'Smile', className: 'font-display italic text-3xl' },
  { name: 'natural', className: 'font-extrabold lowercase text-2xl tracking-tight' },
  { name: 'Mockup', className: 'font-display text-3xl' },
  { name: 'NATURAL BRAND', className: 'font-semibold uppercase tracking-[0.25em] text-sm' },
  { name: 'Coffee', className: 'font-display italic text-3xl' },
  { name: 'Sunwise', className: 'font-bold text-2xl tracking-tight' },
];

export default function LogoMarquee() {
  const row = [...partners, ...partners];
  return (
    <section aria-label="Trusted by" className="py-14 sm:py-16">
      <p className="text-center text-sm text-ink/50">Trusted by homeowners and brands across the country</p>
      <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-16 pr-16 hover:[animation-play-state:paused]">
          {row.map((p, i) => (
            <span key={i} aria-hidden={i >= partners.length} className={`whitespace-nowrap text-ink/40 ${p.className}`}>
              {p.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
