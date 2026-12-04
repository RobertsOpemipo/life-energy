import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Star } from 'lucide-react';
import { ContainerScroll } from '@/components/ui/container-scroll-animation';
import { TextShimmer } from '@/components/arc/text-shimmer/text-shimmer';
import StatCounter from '@/components/StatCounter';
import { Accent } from '@/components/ui/SectionHeading';
import { images, stats } from '@/lib/site';

const avatars = [
  'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
  'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
  'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
];

function HeroTitle() {
  return (
    <div className="flex flex-col items-center px-4">
      <div className="inline-flex items-center gap-3 rounded-full border border-ink/10 bg-surface py-1.5 pl-1.5 pr-4 shadow-sm">
        <div className="flex -space-x-2">
          {avatars.map((src) => (
            <div key={src} className="relative h-7 w-7 overflow-hidden rounded-full bg-sand ring-2 ring-surface">
              <Image src={src} alt="" fill sizes="28px" className="object-cover" />
            </div>
          ))}
        </div>
        <span className="flex items-center gap-1 text-sm">
          <Star className="h-3.5 w-3.5 fill-sun text-sun" />
          <span className="font-semibold">4.9</span>
          <span className="text-ink/55">from 3.5k+ happy clients</span>
        </span>
      </div>

      <h1 className="mt-7 max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.035em] text-ink text-balance sm:text-7xl lg:text-[5.5rem]">
        Installation and maintenance of <Accent>solar panels</Accent>
      </h1>

      <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/60">
        We design, install and care for solar systems that cut your energy bills and your carbon footprint — from
        first consultation to decades of output.
      </p>

      <div className="mt-8 mb-16 flex w-full flex-col gap-3 sm:w-auto sm:flex-row md:mb-16">
        <Link
          href="/contact"
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-sun px-7 py-4 text-base font-semibold text-night transition hover:bg-ink hover:text-cream"
        >
          Get started
          <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
        <Link
          href="#services"
          className="inline-flex items-center justify-center rounded-full border border-ink/15 px-7 py-4 text-base font-medium transition hover:bg-ink/5"
        >
          Explore services
        </Link>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Soft sun glow behind the headline */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_178_30/0.28),transparent)] blur-2xl" />

      <ContainerScroll
        titleComponent={<HeroTitle />}
        offset={['start start', 'end end']}
        className="h-auto md:h-auto pt-0 md:pt-0 pb-10 md:pb-16"
      >
        <div className="relative h-full w-full overflow-hidden rounded-xl bg-forest text-white">
          <Image
            src={images.hero}
            alt="Engineer in a hard hat inspecting a large solar panel array"
            fill
            priority
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/20 to-transparent" />

          {/* Live-style badge */}
          <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-night/50 px-3 py-1.5 text-xs font-medium backdrop-blur-md md:left-6 md:top-6">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sun opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sun" />
            </span>
            <span className="arc contents [--text-shimmer-base:rgb(255_255_255/0.55)] [--text-shimmer-highlight:#fff]">
              <TextShimmer duration={2.4}>Generating clean energy</TextShimmer>
            </span>
          </div>

          {/* Coverage ring */}
          <div className="absolute right-4 top-4 hidden items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xl sm:flex md:right-6 md:top-6">
            <div className="relative h-14 w-14 shrink-0">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36" aria-hidden>
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="currentColor" strokeWidth="3" className="text-white/15" />
                <circle
                  cx="18"
                  cy="18"
                  r="15.9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeDasharray="75 100"
                  strokeLinecap="round"
                  className="text-sun"
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-[11px] font-semibold">170k+</span>
            </div>
            <div>
              <p className="text-sm font-semibold leading-tight">Solar drives across</p>
              <p className="text-sm font-semibold leading-tight">the whole country</p>
            </div>
          </div>

          {/* Stats */}
          <dl className="absolute inset-x-3 bottom-3 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl md:inset-x-6 md:bottom-6 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-night/40 px-4 py-4 md:px-6 md:py-5">
                <dt className="text-xs text-white/60 md:text-sm">{s.label}</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight md:text-4xl">
                  <StatCounter stat={s} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </ContainerScroll>
    </section>
  );
}
