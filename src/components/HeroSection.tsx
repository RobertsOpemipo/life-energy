import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Star } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { Accent } from '@/components/ui/SectionHeading';
import { images, stats } from '@/lib/site';

const avatars = [
  'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
  'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
  'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
];

export default function HeroSection() {
  return (
    <section className="px-3 sm:px-4 pt-2">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-forest text-white">
        <Image
          src={images.hero}
          alt="Solar panels with wind turbines on the horizon"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/55 to-night/10" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night/70 via-transparent to-transparent" />

        <div className="mx-auto flex min-h-[calc(100svh-6rem)] max-w-7xl flex-col justify-end px-6 pb-8 pt-28 sm:px-12 sm:pb-12 lg:min-h-[760px]">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Reveal>
                <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 py-1.5 pl-1.5 pr-4 backdrop-blur-md">
                  <div className="flex -space-x-2">
                    {avatars.map((src) => (
                      <div key={src} className="relative h-7 w-7 overflow-hidden rounded-full bg-sand ring-2 ring-forest">
                        <Image src={src} alt="" fill sizes="28px" className="object-cover" />
                      </div>
                    ))}
                  </div>
                  <span className="flex items-center gap-1 text-sm">
                    <Star className="h-3.5 w-3.5 fill-sun text-sun" />
                    <span className="font-semibold">4.9</span>
                    <span className="text-white/60">from 3.5k+ happy clients</span>
                  </span>
                </div>
              </Reveal>

              <Reveal delay={100}>
                <h1 className="mt-7 text-5xl sm:text-7xl lg:text-[5.75rem] font-semibold tracking-[-0.035em] leading-[0.95] text-balance">
                  Installation and maintenance of <Accent>solar panels</Accent>
                </h1>
              </Reveal>

              <Reveal delay={200}>
                <p className="mt-6 max-w-xl text-lg text-white/70 leading-relaxed">
                  We design, install and care for solar systems that cut your energy bills and your carbon
                  footprint — from first consultation to decades of output.
                </p>
              </Reveal>

              <Reveal delay={300}>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-sun px-7 py-4 text-base font-semibold text-night transition hover:bg-white"
                  >
                    Get started
                    <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <Link
                    href="#services"
                    className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-7 py-4 text-base font-medium backdrop-blur-md transition hover:bg-white/15"
                  >
                    Explore services
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal delay={400} className="lg:col-span-4 lg:justify-self-end">
              <div className="flex items-center gap-5 rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl">
                <div className="relative h-20 w-20 shrink-0">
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
                  <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold">170k+</span>
                </div>
                <div>
                  <p className="text-lg font-semibold leading-tight">Solar drives across the whole country</p>
                  <p className="mt-1 text-sm text-white/60">and growing every month</p>
                </div>
              </div>
            </Reveal>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 backdrop-blur-xl md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-night/30 px-5 py-6 sm:px-7">
                <dt className="text-sm text-white/55">{s.label}</dt>
                <dd className="mt-1 text-3xl sm:text-4xl font-semibold tracking-tight">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
