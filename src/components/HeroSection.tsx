import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Star } from 'lucide-react';
import { TextShimmer } from '@/components/arc/text-shimmer/text-shimmer';
import HeroScene from '@/components/HeroScene';
import StatCounter from '@/components/StatCounter';
import { images, stats } from '@/lib/site';

const avatars = [images.avatar1, images.avatar2, images.avatar3];
const title: { text: string; accent?: boolean }[] = [
  { text: 'Installation' },
  { text: 'and' },
  { text: 'maintenance' },
  { text: 'of' },
  { text: 'solar', accent: true },
  { text: 'panels', accent: true },
];

/** Delay (ms) for an element's entrance; the CSS in globals.css (.hero-in) reads it. */
const d = (ms: number) => ({ '--d': ms }) as CSSProperties;

export default function HeroSection() {
  return (
    // Full-screen and full-bleed: it sits under the (fixed) navbar on the home page.
    <section className="relative z-[1]">
      <div className="hero-sky relative isolate h-[max(1000px,100svh)] overflow-clip rounded-b-[2.5rem] text-white sm:h-[max(760px,100svh)]">
        {/* 3D sunrise; the CSS gradient on .hero-sky shows until it loads (or if WebGL is unavailable). */}
        <HeroScene className="absolute inset-0 -z-10" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(11_23_18/0.75)_0%,rgb(11_23_18/0.35)_55%,transparent_70%)] sm:bg-[linear-gradient(100deg,rgb(11_23_18/0.78)_0%,rgb(11_23_18/0.35)_45%,transparent_70%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-night/80 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-night/60 to-transparent" />

        <div className="hero-content mx-auto flex h-full max-w-[90rem] flex-col justify-between px-6 pb-6 pt-32 sm:px-12 sm:pb-8 sm:pt-36 lg:pt-40">
          <div className="max-w-3xl">
            <div
              className="hero-in inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 py-1.5 pl-1.5 pr-4 backdrop-blur-md"
              style={d(100)}
            >
              <div className="flex -space-x-2">
                {avatars.map((src) => (
                  <div key={src.src} className="relative h-7 w-7 overflow-hidden rounded-full bg-sand ring-2 ring-forest">
                    <Image src={src} alt="" fill sizes="28px" className="object-cover" />
                  </div>
                ))}
              </div>
              <span className="flex items-center gap-1 text-sm">
                <Star className="h-3.5 w-3.5 fill-sun text-sun" />
                <span className="font-semibold">4.9</span>
                <span className="text-white/65">from 3.5k+ happy clients</span>
              </span>
            </div>

            <h1 className="mt-7 text-[2.9rem] font-semibold leading-[1] tracking-[-0.035em] sm:text-7xl lg:text-[5.75rem]">
              {title.map((w, i) => (
                <span key={w.text}>
                  <span className="hero-word">
                    <span
                      style={{ '--i': i } as CSSProperties}
                      className={w.accent ? 'pr-[0.08em] font-serif font-normal italic text-sun' : undefined}
                    >
                      {w.text}
                    </span>
                  </span>{' '}
                </span>
              ))}
            </h1>

            <p className="hero-in mt-6 max-w-xl text-lg leading-relaxed text-white/75" style={d(850)}>
              We design, install and care for solar systems that cut your energy bills and your carbon footprint — from
              first consultation to decades of output.
            </p>

            <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row" style={d(1000)}>
              <Link
                href="/contact"
                transitionTypes={['nav-forward']}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-sun px-7 py-4 text-base font-semibold text-night shadow-[0_10px_40px_-10px_rgb(255_178_30/0.7)] transition hover:bg-white"
              >
                Get a free quote
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/projects"
                transitionTypes={['nav-forward']}
                className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-7 py-4 text-base font-medium backdrop-blur-md transition hover:border-white/60 hover:bg-white/10"
              >
                See our projects
              </Link>
            </div>
          </div>

          {/* Floating cards over the sky (large screens) */}
          <div className="pointer-events-none absolute right-12 top-44 hidden flex-col items-end gap-4 xl:flex">
            <div className="hero-in" style={d(1350)}>
              <div className="hero-float flex items-center gap-2 rounded-full border border-white/15 bg-night/40 px-4 py-2 text-sm font-medium backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sun opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-sun" />
                </span>
                <span className="arc contents [--text-shimmer-base:rgb(255_255_255/0.6)] [--text-shimmer-highlight:#fff]">
                  <TextShimmer duration={2.4}>Generating clean energy</TextShimmer>
                </span>
              </div>
            </div>
            <div className="hero-in mr-16" style={d(1550)}>
              <div className="hero-float flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xl [animation-delay:-3s]">
                <div className="relative h-14 w-14 shrink-0">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36" aria-hidden>
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="currentColor" strokeWidth="3" className="text-white/15" />
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="hero-ring text-sun" />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-[11px] font-semibold">170k+</span>
                </div>
                <div className="text-sm font-semibold leading-tight">
                  <p>Solar drives across</p>
                  <p>the whole country</p>
                </div>
              </div>
            </div>
          </div>

          <dl
            className="hero-in grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl md:grid-cols-4"
            style={d(1200)}
          >
            {stats.map((s) => (
              <div key={s.label} className="bg-night/35 px-4 py-4 md:px-6 md:py-5">
                <dt className="text-xs text-white/60 md:text-sm">{s.label}</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight md:text-4xl">
                  <StatCounter stat={s} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
