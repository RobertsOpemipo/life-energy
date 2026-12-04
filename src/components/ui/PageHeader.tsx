import type { ReactNode } from 'react';
import { Eyebrow } from '@/components/ui/SectionHeading';

export default function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <section className="px-3 sm:px-4 pt-2">
      <div className="relative overflow-hidden rounded-[2rem] bg-forest px-6 py-20 sm:px-12 sm:py-28 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sun/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-leaf/40 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <Eyebrow tone="dark">{eyebrow}</Eyebrow>
          <h1 className="mt-5 max-w-3xl text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.02] text-balance">
            {title}
          </h1>
          {description && <p className="mt-6 max-w-xl text-lg text-white/65 leading-relaxed">{description}</p>}
        </div>
      </div>
    </section>
  );
}
