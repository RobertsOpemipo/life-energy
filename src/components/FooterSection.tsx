import Link from 'next/link';
import { PhoneCall, ArrowUpRight } from 'lucide-react';
import AnimatedWaveFooter from '@/components/ui/animated-wave-footer';
import { Accent } from '@/components/ui/SectionHeading';
import { site } from '@/lib/site';

export default function FooterSection() {
  return (
    <div className="px-3 sm:px-4 pb-3 pt-24">
      {/* CTA */}
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-sun px-6 py-14 sm:px-14 sm:py-20">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/40 blur-3xl" />
        <div className="relative flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-2xl text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.02] text-night text-balance">
            Let&apos;s talk about your <Accent>next solar</Accent> project.
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-night px-7 py-4 text-base font-medium text-white transition hover:bg-forest"
            >
              Get started now
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href={site.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-night/20 px-6 py-4 text-base font-medium text-night transition hover:bg-night/5"
            >
              <PhoneCall className="h-4 w-4" /> {site.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Footer body */}
      <div className="mx-auto mt-3 max-w-7xl">
        <AnimatedWaveFooter />
      </div>
    </div>
  );
}
