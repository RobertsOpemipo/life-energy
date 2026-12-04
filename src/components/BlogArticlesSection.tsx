import { ViewTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading, { Accent } from '@/components/ui/SectionHeading';
import { articles, type Article } from '@/lib/site';

export function ArticleCard({ item }: { item: Article }) {
  return (
    <Link href={`/blog/${item.slug}`} className="group flex h-full flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-sand">
        <ViewTransition name={`article-${item.slug}`} share="morph" default="none">
          <div className="absolute inset-0 overflow-hidden rounded-3xl">
            <Image
              src={item.img}
              placeholder="blur"
              alt=""
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        </ViewTransition>
        <span className="absolute left-4 top-4 rounded-full bg-surface/90 px-3 py-1 text-xs font-medium backdrop-blur">
          {item.tag}
        </span>
      </div>
      <div className="mt-5 flex items-center gap-2 text-sm text-ink/50">
        <span>{item.date}</span>
        <span aria-hidden>·</span>
        <span>{item.read}</span>
      </div>
      <h3 className="mt-2 flex items-start justify-between gap-4 text-xl font-semibold tracking-tight leading-snug">
        <span className="transition-colors group-hover:text-leaf">{item.title}</span>
        <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-ink/30 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-leaf" />
      </h3>
      <p className="mt-2 text-ink/60 leading-relaxed">{item.excerpt}</p>
    </Link>
  );
}

export default function BlogArticlesSection() {
  return (
    <section className="px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="From the blog"
            title={
              <>
                Our interesting <Accent>articles</Accent>
              </>
            }
          />
          <Link
            href="/blog"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-ink/15 px-5 py-3 text-sm font-medium transition hover:bg-ink hover:text-cream lg:self-auto"
          >
            View all posts
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          {articles.map((a, i) => (
            <Reveal key={a.title} delay={i * 100}>
              <ArticleCard item={a} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
