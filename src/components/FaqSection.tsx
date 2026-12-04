'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PhoneCall, Plus } from 'lucide-react';
import SectionHeading, { Accent } from '@/components/ui/SectionHeading';
import { faqs, site } from '@/lib/site';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Questions & answers"
              title={
                <>
                  Things you need to <Accent>know about us</Accent>
                </>
              }
              description="Can't find what you're looking for? Our team is happy to help."
            />
            <a
              href={site.phoneHref}
              className="group mt-8 inline-flex items-center gap-4 rounded-full border border-ink/10 bg-surface py-2 pl-2 pr-6 transition hover:border-leaf"
            >
              <div className="flex -space-x-2">
                <div className="relative h-11 w-11 overflow-hidden rounded-full bg-sand ring-2 ring-surface">
                  <Image
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&q=80"
                    alt=""
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ember text-white ring-2 ring-surface">
                  <PhoneCall className="h-4 w-4" />
                </div>
              </div>
              <div>
                <p className="text-xs text-ink/50">Call us at</p>
                <p className="font-semibold group-hover:text-leaf">{site.phone}</p>
              </div>
            </a>
          </div>
        </div>

        <div className="divide-y divide-ink/10 border-y border-ink/10 lg:col-span-7">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <h3>
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${idx}`}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className={`text-lg sm:text-xl font-medium tracking-tight transition-colors ${isOpen ? 'text-leaf' : 'text-ink'}`}>
                      {item.question}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen ? 'rotate-45 bg-leaf text-white' : 'bg-ink/5 text-ink'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-${idx}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-xl pb-6 pr-12 leading-relaxed text-ink/60">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
