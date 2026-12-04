import type { Metadata } from 'next';
import Image from 'next/image';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeading, { Accent } from '@/components/ui/SectionHeading';
import WorkingStepsSection from '@/components/WorkingStepsSection';
import FaqSection from '@/components/FaqSection';
import { services } from '@/lib/site';
import PageTransition from '@/components/ui/PageTransition';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Residential and commercial solar, battery storage, and ongoing maintenance and monitoring.',
};

export default function ServicePage() {
  return (
    <PageTransition>
      <>
        <PageHeader
          time="12:30"
          eyebrow="Services"
          title={
            <>
              Our services <Accent>&amp; process</Accent>
            </>
          }
          description="End-to-end solar: design, engineering, installation and long-term care for homes and businesses."
        />

        <section className="px-4 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-7xl space-y-4">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="grid items-center gap-6 rounded-3xl border border-ink/[0.07] bg-surface p-3 md:grid-cols-2">
                  <div className={`relative h-64 overflow-hidden rounded-2xl bg-sand md:h-80 ${i % 2 ? 'md:order-2' : ''}`}>
                    <Image src={s.img} alt="" placeholder="blur" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="px-4 pb-6 md:px-10 md:pb-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-leaf">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="mt-6 text-3xl font-semibold tracking-tight">{s.title}</h2>
                    <p className="mt-3 max-w-md text-lg leading-relaxed text-ink/60">{s.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <SectionHeading
            eyebrow="Our 4 working steps"
            title={
              <>
                From first call to <Accent>first kilowatt</Accent>
              </>
            }
          />
        </div>
        <div className="-mt-12 sm:-mt-16">
          <WorkingStepsSection showHeading={false} />
        </div>
        <FaqSection />
      </>
    </PageTransition>
  );
}
