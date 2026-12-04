import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import TiltCard from '@/components/ui/TiltCard';
import SectionHeading, { Accent } from '@/components/ui/SectionHeading';
import { services } from '@/lib/site';

export default function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-24 px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Our solar services"
            title={
              <>
                Produce your own clean energy and <Accent>save the environment</Accent>
              </>
            }
          />
          <Link
            href="/service"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-ink/15 px-5 py-3 text-sm font-medium transition hover:bg-ink hover:text-cream lg:self-auto"
          >
            All services
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={i * 90}>
                <TiltCard className="rounded-3xl">
                <Link
                  href="/service"
                  className="group relative flex h-80 sm:h-[440px] flex-col justify-end overflow-hidden rounded-3xl bg-forest p-6 text-white"
                >
                  <Image
                    src={item.img}
                    placeholder="blur"
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night via-night/50 to-transparent" />
                  <div className="absolute left-6 top-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md transition-colors group-hover:bg-sun group-hover:text-night">
                    <Icon className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="absolute right-6 top-7 h-5 w-5 opacity-0 transition-all group-hover:opacity-100" />
                  <div className="relative">
                    <h3 className="text-2xl font-semibold tracking-tight">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{item.desc}</p>
                  </div>
                </Link>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
