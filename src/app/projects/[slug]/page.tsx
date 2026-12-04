import type { Metadata } from 'next';
import { ViewTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, Quote } from 'lucide-react';
import PageTransition from '@/components/ui/PageTransition';
import { Eyebrow } from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import StatCounter from '@/components/StatCounter';
import { getProject, projects } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

// Every case study is prerendered at build time; unknown slugs go to the 404 page.
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: { images: [{ url: project.img.src, width: project.img.width, height: project.img.height, alt: project.alt }] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <PageTransition>
      <article className="px-4 pb-20 pt-8 sm:px-8 sm:pb-28">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/projects"
            transitionTypes={['nav-back']}
            className="group inline-flex items-center gap-2 text-sm font-medium text-ink/60 transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            All projects
          </Link>

          <header className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Eyebrow>
                {project.category} · {project.place} · {project.year}
              </Eyebrow>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-6xl">
                {project.title}
              </h1>
            </div>
            <p className="text-lg leading-relaxed text-ink/65 lg:col-span-4">{project.summary}</p>
          </header>

          <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
            <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[2rem] bg-sand sm:aspect-[16/8]">
              <Image src={project.img} alt={project.alt} placeholder="blur" fill priority sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover" />
            </div>
          </ViewTransition>

          <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink/[0.07] bg-ink/[0.07] md:grid-cols-4">
            {project.facts.map((f) => (
              <div key={f.label} className="bg-surface p-6 sm:p-8">
                <dt className="text-sm text-ink/55">{f.label}</dt>
                <dd className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                  <StatCounter stat={f} />
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-20 grid gap-12 md:grid-cols-2 md:gap-16">
            <Reveal>
              <Eyebrow>The challenge</Eyebrow>
              <p className="mt-5 text-xl leading-relaxed text-ink/80 sm:text-2xl sm:leading-relaxed">{project.challenge}</p>
            </Reveal>
            <Reveal delay={100}>
              <Eyebrow>Our solution</Eyebrow>
              <ul className="mt-5 space-y-5">
                {project.solution.map((s) => (
                  <li key={s} className="flex gap-4 text-lg leading-relaxed text-ink/75">
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint text-leaf">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="mt-20 grid gap-4 sm:grid-cols-3">
            {project.gallery.map((g, i) => (
              <Reveal key={g.alt} delay={i * 80} className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-sand">
                <Image src={g.img} alt={g.alt} placeholder="blur" fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-20">
            <figure className="relative overflow-hidden rounded-[2rem] bg-forest px-6 py-14 text-white sm:px-14 sm:py-20">
              <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sun/25 blur-3xl" />
              <Quote className="relative h-10 w-10 text-sun" />
              <blockquote className="relative mt-6 max-w-3xl font-serif text-3xl italic leading-snug sm:text-4xl">
                “{project.quote.text}”
              </blockquote>
              <figcaption className="relative mt-8 text-white/70">
                <span className="font-semibold text-white">{project.quote.name}</span> · {project.quote.role}
              </figcaption>
            </figure>
          </Reveal>

          <Link
            href={`/projects/${next.slug}`}
            transitionTypes={['nav-forward']}
            className="group mt-6 flex items-center justify-between gap-6 rounded-[2rem] border border-ink/[0.07] bg-surface p-6 transition-colors hover:border-leaf sm:p-8"
          >
            <div className="flex items-center gap-5">
              <div className="relative hidden h-20 w-28 shrink-0 overflow-hidden rounded-2xl bg-sand sm:block">
                <Image src={next.img} alt="" placeholder="blur" fill sizes="112px" className="object-cover" />
              </div>
              <div>
                <p className="text-sm text-ink/55">Next project</p>
                <p className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">{next.title}</p>
              </div>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-cream transition-colors group-hover:bg-leaf">
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </article>
    </PageTransition>
  );
}
