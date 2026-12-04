import Image from 'next/image';
import Reveal from '@/components/ui/Reveal';
import SectionHeading, { Accent } from '@/components/ui/SectionHeading';
import { steps } from '@/lib/site';

export default function WorkingStepsSection({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section className="px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        {showHeading && (
          <SectionHeading
            align="center"
            eyebrow="How it works"
            title={
              <>
                Four simple steps to <Accent>going solar</Accent>
              </>
            }
          />
        )}

        <div className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-4 ${showHeading ? 'mt-16' : ''}`}>
          {steps.map((s, i) => (
            <Reveal key={s.num} delay={i * 100}>
              <div className="group relative flex h-full flex-col rounded-3xl border border-ink/[0.07] bg-white p-3 transition hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgb(14_29_22/0.25)]">
                <div className="relative h-44 overflow-hidden rounded-2xl bg-sand">
                  <Image
                    src={s.img}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col px-3 pb-4 pt-6">
                  <span className="font-display text-5xl italic leading-none text-leaf">{s.num}</span>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">{s.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
