import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowUpRight,
  Box,
  Gauge,
  Layers,
  Moon,
  MousePointerClick,
  Search,
  ShieldCheck,
  Accessibility,
  type LucideIcon,
} from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeading, { Accent } from '@/components/ui/SectionHeading';
import PageTransition from '@/components/ui/PageTransition';
import Reveal from '@/components/ui/Reveal';
import { site } from '@/lib/site';
import pkg from '../../../package.json';

export const metadata: Metadata = {
  title: 'How it’s built',
  description: 'The design and engineering behind the LifeEnergy concept site: Next.js 16, React 19 view transitions, three.js and more.',
};

const highlights: { icon: LucideIcon; title: string; body: string; href: string; cta: string }[] = [
  {
    icon: Box,
    title: 'Two 3D scenes',
    body: 'A sunrise over an instanced solar farm in the hero, and a planner that adds panels as you drag the sliders. Both load lazily and pause off-screen.',
    href: '/#planner',
    cta: 'Try the planner',
  },
  {
    icon: Layers,
    title: 'Page transitions',
    body: 'React’s <ViewTransition> slides pages in the direction you travel, and project photos morph from the grid into the case study.',
    href: '/projects',
    cta: 'Open a case study',
  },
  {
    icon: Moon,
    title: 'Eclipse theme switch',
    body: 'Light and dark mode with a circular reveal built on the View Transitions API. The choice is saved, and an inline script prevents a flash on load.',
    href: '/',
    cta: 'Toggle it in the header',
  },
  {
    icon: MousePointerClick,
    title: 'Motion that earns its place',
    body: 'A scroll-linked hero, rolling counters, elastic sliders and a scroll-driven reading bar on articles. Every animation switches off with “reduce motion”.',
    href: '/blog/how-solar-panels-work',
    cta: 'Read an article',
  },
  {
    icon: ShieldCheck,
    title: 'Server-validated form',
    body: 'The contact form validates on the server with a Server Action and useActionState, shows inline errors and filters bots with a honeypot.',
    href: '/contact',
    cta: 'Try submitting it empty',
  },
  {
    icon: Gauge,
    title: 'Fast by default',
    body: 'Every page is prerendered at build time. Photos are self-hosted, resized and served as AVIF/WebP with blurred placeholders.',
    href: '/',
    cta: 'View the home page',
  },
  {
    icon: Search,
    title: 'Ready to be found',
    body: 'Per-page titles and descriptions, a share-preview image generated from code, a sitemap and a robots file.',
    href: '/sitemap.xml',
    cta: 'See the sitemap',
  },
  {
    icon: Accessibility,
    title: 'Accessible',
    body: 'Semantic landmarks, visible keyboard focus, labelled controls, live regions for form feedback and alt text on every photo.',
    href: '/contact',
    cta: 'Tab through the form',
  },
];

const deps = pkg.dependencies as Record<string, string>;
const devDeps = pkg.devDependencies as Record<string, string>;
const version = (v?: string) => (v ? v.replace(/^[\^~]/, '') : '');
const stack = [
  { name: 'Next.js', version: version(deps.next), note: 'App Router, every page prerendered' },
  { name: 'React', version: version(deps.react), note: 'Server Components, ViewTransition' },
  { name: 'TypeScript', version: version(devDeps.typescript), note: 'End to end' },
  { name: 'Tailwind CSS', version: version(devDeps.tailwindcss), note: 'Design tokens with @theme' },
  { name: 'three.js', version: version(deps.three), note: 'The 3D planner' },
  { name: 'Motion', version: version(deps.motion), note: 'Counters, sliders, scroll effects' },
  { name: 'shadcn/ui + Arc UI', version: '', note: 'Accessible primitives, restyled' },
  { name: 'Vercel', version: '', note: 'Hosting and image optimisation' },
];

const palette = [
  { name: 'Forest', cls: 'bg-forest', hex: '#0F3325' },
  { name: 'Leaf', cls: 'bg-leaf', hex: '#1F8A5B' },
  { name: 'Sun', cls: 'bg-sun', hex: '#FFB21E' },
  { name: 'Ember', cls: 'bg-ember', hex: '#F26B1D' },
  { name: 'Night', cls: 'bg-night', hex: '#0E1D16' },
  { name: 'Mint', cls: 'bg-mint', hex: '#E3F4EA' },
];

export default function ColophonPage() {
  const { name, url } = site.builtBy;
  return (
    <PageTransition>
      <PageHeader
          time="22:00"
        eyebrow="Behind the build"
        title={
          <>
            How this site was <Accent>built</Accent>
          </>
        }
        description="LifeEnergy is a fictional solar company, designed and built as a portfolio project. Here’s what’s under the hood, and where to see each piece in action."
      />

      <section className="section-y px-4 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Highlights" title={<>Things worth <Accent>poking at</Accent></>} />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map(({ icon: Icon, title, body, href, cta }, i) => (
              <Reveal key={title} delay={(i % 4) * 70} className="h-full">
                <div className="flex h-full flex-col rounded-3xl border border-ink/[0.07] bg-surface p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-leaf">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">{title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60">{body}</p>
                  <Link href={href} className="group mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-leaf">
                    {cta}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-8 sm:pb-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Stack" title={<>The <Accent>toolbox</Accent></>} />
            <ul className="mt-10 divide-y divide-ink/[0.07] border-y border-ink/[0.07]">
              {stack.map((t) => (
                <li key={t.name} className="flex items-baseline justify-between gap-4 py-4">
                  <span className="font-medium">
                    {t.name}
                    {t.version && <span className="ml-2 font-mono text-xs text-ink/45">v{t.version}</span>}
                  </span>
                  <span className="text-right text-sm text-ink/55">{t.note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeading eyebrow="Design system" title={<>Colour &amp; <Accent>type</Accent></>} />
            <div className="mt-10 grid grid-cols-3 gap-3">
              {palette.map((c) => (
                <div key={c.name} className="overflow-hidden rounded-2xl border border-ink/[0.07] bg-surface">
                  <div className={`h-20 ${c.cls}`} />
                  <div className="p-3">
                    <p className="text-sm font-medium">{c.name}</p>
                    <p className="font-mono text-xs text-ink/45">{c.hex}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-ink/[0.07] bg-surface p-6">
              <p className="text-4xl font-semibold tracking-tight">
                Geist <span className="font-serif font-normal italic text-leaf">&amp; Instrument Serif</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">
                A clean grotesque for everything functional, with an italic serif accent for warmth in headlines.
                Colours are semantic tokens that swap in dark mode, so components never hard-code a theme.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-8 sm:pb-28">
        <div className="mx-auto max-w-7xl rounded-3xl bg-sand/60 p-6 text-sm leading-relaxed text-ink/65 sm:p-8">
          <p>
            <span className="font-semibold text-ink">Credits.</span> Photography from Pexels and Unsplash. Components adapted
            from shadcn/ui and Arc UI (MIT). Icons by Lucide.
            {name && (
              <>
                {' '}Designed and built by{' '}
                {url ? (
                  <a href={url} className="font-medium text-leaf underline-offset-4 hover:underline">
                    {name}
                  </a>
                ) : (
                  <span className="font-medium text-ink">{name}</span>
                )}
                .
              </>
            )}
          </p>
          <p className="mt-3">
            LifeEnergy, its staff, clients, quotes, contact details and project figures are fictional and for demonstration
            only.
          </p>
        </div>
      </section>
    </PageTransition>
  );
}
