import type { Metadata } from 'next';
import Image from 'next/image';
import PageHeader from '@/components/ui/PageHeader';
import { Accent } from '@/components/ui/SectionHeading';
import WhyUsSection from '@/components/WhyUsSection';
import StatCounter from '@/components/StatCounter';
import { images, stats } from '@/lib/site';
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

        <WhyUsSection />
      </>
    </PageTransition>
  );
}
