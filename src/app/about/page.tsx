import type { Metadata } from 'next';
import Image from 'next/image';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeading, { Accent } from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { BadgeCheck, Compass, Hourglass, Leaf } from 'lucide-react';
import StatCounter from '@/components/StatCounter';
import { images, milestones, stats, team, values } from '@/lib/site';

const valueIcons = [BadgeCheck, Compass, Hourglass, Leaf];
import PageTransition from '@/components/ui/PageTransition';

export const metadata: Metadata = {
  title: 'About us',
  description:
    'How a small team of engineers and installers set out to make going solar straightforward.',
};

export default function AboutPage() {
  return (
    <PageTransition>
      <>
        <PageHeader
          time="08:00"
          eyebrow="About us"
          title={
            <>
              Pioneering <Accent>renewable energy</Accent>
            </>
          }
          description="LifeEnergy delivers solar technology designed to power commercial enterprises and modern homes with zero emissions."
        />

        <section className="px-4 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="relative h-[420px] overflow-hidden rounded-3xl bg-sand sm:h-[520px]">
              <Image src={images.crew} placeholder="blur" alt="Installation crew fitting solar panels on a flat roof" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight text-balance">
                One team from first quote to the last kilowatt.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ink/60">
                We started LifeEnergy to make solar straightforward. Our engineers, installers and support staff work as
                one team, so the people who design your system are the same people who stand behind it.
              </p>
              <dl className="mt-10 grid grid-cols-2 gap-6">
                {stats.map((s) => (
                  <div key={s.label} className="border-t border-ink/10 pt-4">
                    <dd className="text-4xl font-semibold tracking-tight">
                      <StatCounter stat={s} />
                    </dd>
                    <dt className="mt-1 text-sm text-ink/55">{s.label}</dt>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Story timeline */}
        <section className="px-4 pb-20 sm:px-8 sm:pb-28">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="Our story" title={<>From one van to <Accent>4.8 megawatts</Accent></>} />
            <ol className="relative mt-14 grid gap-10 md:grid-cols-5 md:gap-6">
              <span aria-hidden className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-sun via-leaf to-leaf/20 md:left-0 md:top-[7px] md:h-px md:w-full md:bg-gradient-to-r" />
              {milestones.map((m, i) => (
                <li key={m.year} className="relative pl-10 md:pl-0 md:pt-10">
                  <Reveal delay={i * 120}>
                    <span aria-hidden className="absolute left-0 top-1 h-[15px] w-[15px] rounded-full border-[3px] border-cream bg-sun shadow-[0_0_0_1px_rgb(255_178_30/0.5)] md:top-0" />
                    <p className="font-mono text-sm font-semibold text-leaf">{m.year}</p>
                    <h3 className="mt-2 text-lg font-semibold tracking-tight">{m.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/60">{m.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Values */}
        <section className="px-3 sm:px-4">
          <div className="relative overflow-hidden rounded-[2rem] bg-forest px-6 py-20 text-white sm:px-12 sm:py-24">
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sun/20 blur-3xl" />
            <div className="relative mx-auto max-w-6xl">
              <SectionHeading tone="dark" eyebrow="What we stand for" title={<>Four promises we <Accent>keep</Accent></>} />
              <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {values.map((v, i) => {
                  const Icon = valueIcons[i];
                  return (
                    <Reveal key={v.title} delay={i * 90} className="h-full">
                      <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sun text-night">
                          <Icon className="h-5 w-5" />
                        </span>
                        <h3 className="mt-5 text-lg font-semibold">{v.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-white/60">{v.text}</p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="px-4 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="The team" title={<>The people behind <Accent>your panels</Accent></>} />
            <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
              {team.map((p, i) => (
                <Reveal key={p.name} delay={i * 90}>
                  <figure className="group">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-sand">
                      <Image
                        src={p.img}
                        alt={`Portrait of ${p.name}`}
                        placeholder="blur"
                        fill
                        sizes="(min-width: 1024px) 25vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-x-3 bottom-3 translate-y-2 rounded-2xl bg-night/60 p-3 text-sm text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 max-lg:hidden">
                        {p.note}
                      </div>
                    </div>
                    <figcaption className="mt-4">
                      <p className="font-semibold tracking-tight">{p.name}</p>
                      <p className="text-sm text-ink/55">{p.role}</p>
                      <p className="mt-1 text-sm text-ink/45 lg:hidden">{p.note}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </>
    </PageTransition>
  );
}
