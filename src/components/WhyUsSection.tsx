import { PiggyBank, ShieldCheck, Handshake, Globe2 } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading, { Accent } from '@/components/ui/SectionHeading';
import SolarPlanner from '@/components/SolarPlanner';

const features = [
  { icon: PiggyBank, title: 'Financial savings', desc: 'Lower bills from day one, with flexible financing options.' },
  { icon: ShieldCheck, title: 'Well experienced', desc: 'Certified engineers and crews with thousands of installs.' },
  { icon: Handshake, title: 'Our commitment', desc: 'Clear pricing, honest advice and long-term warranties.' },
  { icon: Globe2, title: 'Global expertise', desc: 'Tier-one panels and proven technology from trusted makers.' },
];

export default function WhyUsSection() {
  return (
    <section id="planner" className="scroll-mt-24 px-3 sm:px-4">
      <div className="relative overflow-hidden rounded-[2rem] bg-forest px-6 py-20 text-white dark:border dark:border-white/10 sm:px-12 sm:py-28">
        <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-leaf/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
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
            </div>
            <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-6 lg:pt-10">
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
          </div>

          <Reveal className="mt-16">
            <SolarPlanner />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
