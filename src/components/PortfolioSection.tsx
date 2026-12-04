import Image from 'next/image';
import SectionHeading, { Accent } from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { projects } from '@/lib/site';

const layout = [
  'md:col-span-2 md:row-span-2',
  'md:col-span-1',
  'md:col-span-1',
  'md:col-span-1',
  'md:col-span-1',
];

export default function PortfolioSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          eyebrow="Our portfolio"
          title={
            <>
              Latest projects we&apos;ve <Accent>done for you</Accent>
            </>
          }
        />
      </div>

      {/* Mobile: swipeable row · Desktop: bento grid */}
      <div className="no-scrollbar mx-auto mt-14 flex max-w-7xl snap-x snap-mandatory gap-4 overflow-x-auto px-4 sm:px-8 md:grid md:auto-rows-[260px] md:grid-cols-4 md:overflow-visible">
        {projects.map((p, i) => (
          <Reveal
            key={p.title}
            delay={i * 80}
            className={`group relative h-96 w-[82vw] shrink-0 snap-center overflow-hidden rounded-3xl bg-sand md:h-auto md:w-auto ${layout[i]}`}
          >
            <Image
              src={p.img}
              placeholder="blur"
              alt={p.title}
              fill
              sizes="(min-width: 768px) 50vw, 82vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-transparent to-transparent opacity-90 transition-opacity md:opacity-0 md:group-hover:opacity-100" />
            <div className="absolute inset-x-5 bottom-5 text-white transition-all md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
              <p className="text-xs font-medium uppercase tracking-widest text-sun">{p.location}</p>
              <p className="mt-1 text-lg font-semibold">{p.title}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
