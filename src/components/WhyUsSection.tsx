import Image from 'next/image';
import { PiggyBank, ShieldCheck, Handshake, Globe2, Play } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading, { Accent } from '@/components/ui/SectionHeading';
import SavingsEstimator from '@/components/SavingsEstimator';
import { images } from '@/lib/site';

const features = [
  { icon: PiggyBank, title: 'Financial savings', desc: 'Lower bills from day one, with flexible financing options.' },
  { icon: ShieldCheck, title: 'Well experienced', desc: 'Certified engineers and crews with thousands of installs.' },
  { icon: Handshake, title: 'Our commitment', desc: 'Clear pricing, honest advice and long-term warranties.' },
  { icon: Globe2, title: 'Global expertise', desc: 'Tier-one panels and proven technology from trusted makers.' },
];

export default function WhyUsSection() {
  return (
    <section className="px-3 sm:px-4">
      <div className="relative overflow-hidden rounded-[2rem] bg-forest px-6 py-20 text-white sm:px-12 sm:py-28">
        <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-leaf/30 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: copy + features + image */}
          <div className="lg:col-span-7">
            <SectionHeading
              tone="dark"
              eyebrow="Why choose LifeEnergy"
              title={
                <>
                  Solar leaders, your <Accent>ideal partner</Accent>
                </>
              }
              description="Going solar should feel simple. We take care of the design, permits, installation and upkeep, so you can enjoy cleaner, cheaper energy without the guesswork."
            />

            <div className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <Reveal key={f.title} delay={i * 80} className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sun">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{f.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-white/55">{f.desc}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <div className="relative mt-12 h-64 overflow-hidden rounded-3xl bg-ink/40 sm:h-72">
              <Image
                src={images.technician}
                alt="Solar technician inspecting panels"
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-ink/60 to-transparent" />
              <a href="#video" className="absolute bottom-5 left-5 flex items-center gap-3 rounded-full bg-white py-2 pl-2 pr-5 text-ink shadow-lg transition hover:bg-sun">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sun">
                  <Play className="h-4 w-4 translate-x-px fill-ink" />
                </span>
                <span className="text-sm font-semibold">How LifeEnergy works</span>
              </a>
            </div>
          </div>

          {/* Right: estimator */}
          <div className="lg:col-span-5 lg:pt-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <SavingsEstimator />
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
