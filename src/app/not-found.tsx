import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Home } from 'lucide-react';
import { Eyebrow } from '@/components/ui/SectionHeading';

export const metadata: Metadata = { title: 'Page not found' };

const popular = [
  { name: 'Our services', href: '/service', desc: 'Residential, commercial, batteries and maintenance' },
  { name: 'Case studies', href: '/projects', desc: 'From family homes to a 4.8 MW solar farm' },
  { name: 'Articles', href: '/blog', desc: 'Plain-English guides to going solar' },
  { name: 'Get a quote', href: '/contact', desc: 'Tell us about your roof' },
];

export default function NotFound() {
  return (
    <section className="px-3 pt-2 sm:px-4">
      <div className="relative overflow-hidden rounded-[2rem] bg-forest px-6 py-20 text-white sm:px-12 sm:py-28">
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-leaf/40 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
          <div>
            <Eyebrow tone="dark">Error 404</Eyebrow>
            <h1 className="mt-5 text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">
              This page is <span className="font-serif font-normal italic text-sun">in the shade</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/65">
              The page you were looking for has moved, or never generated any power in the first place. Let&apos;s get you
              back into the sun.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/"
                className="group inline-flex items-center gap-2 rounded-full bg-sun px-6 py-3.5 font-medium text-night transition hover:bg-white"
              >
                <Home className="h-4 w-4" /> Back to home
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 font-medium text-white transition hover:border-white/60"
              >
                Contact us
              </Link>
            </div>
          </div>

          {/* 4 ☀ 4: the sun is the zero, with a cloud drifting across it */}
          <div aria-hidden className="flex select-none items-center justify-center gap-3 text-[9rem] font-semibold leading-none tracking-tighter sm:text-[12rem]">
            <span className="text-white/90">4</span>
            <span className="relative inline-block h-[0.78em] w-[0.78em]">
              <span className="nf-sun absolute inset-0 rounded-full bg-gradient-to-br from-sun to-ember" />
              <span className="nf-cloud absolute top-[38%] h-[0.3em] w-[0.75em] rounded-full bg-white/90 shadow-[0_0_40px_rgb(255_255_255/0.25)]">
                <span className="absolute -top-[0.13em] left-[0.14em] h-[0.26em] w-[0.26em] rounded-full bg-white/90" />
                <span className="absolute -top-[0.19em] left-[0.34em] h-[0.32em] w-[0.32em] rounded-full bg-white/90" />
              </span>
            </span>
            <span className="text-white/90">4</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-3 py-16 sm:px-8">
        <h2 className="text-sm font-medium text-ink/50">Popular pages</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="group rounded-2xl border border-ink/[0.07] bg-surface p-5 transition-colors hover:border-leaf"
            >
              <p className="flex items-center justify-between font-semibold">
                {p.name}
                <ArrowUpRight className="h-4 w-4 text-ink/30 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-leaf" />
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/55">{p.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
