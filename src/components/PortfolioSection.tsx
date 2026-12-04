import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading, { Accent } from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import ProjectCard from '@/components/ProjectCard';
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
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Our portfolio"
          title={
            <>
              Latest projects we&apos;ve <Accent>done for you</Accent>
            </>
          }
        />
        <Link
          href="/projects"
          transitionTypes={['nav-forward']}
          className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-ink/15 px-5 py-3 text-sm font-medium transition hover:bg-ink hover:text-cream lg:self-auto"
        >
          All case studies
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Mobile: swipeable row · Desktop: bento grid */}
      <div className="no-scrollbar mx-auto mt-14 flex max-w-7xl snap-x snap-mandatory gap-4 overflow-x-auto px-4 sm:px-8 md:grid md:auto-rows-[260px] md:grid-cols-4 md:overflow-visible">
        {projects.slice(0, 5).map((p, i) => (
          <Reveal
            key={p.slug}
            delay={i * 80}
            className={`h-96 w-[82vw] shrink-0 snap-center md:h-auto md:w-auto ${layout[i]}`}
          >
            <ProjectCard project={p} sizes={i === 0 ? '(min-width: 768px) 50vw, 82vw' : '(min-width: 768px) 25vw, 82vw'} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
