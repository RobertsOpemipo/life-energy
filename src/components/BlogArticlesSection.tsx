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

/** Large horizontal card for the newest article at the top of the blog page. */
export function FeaturedArticle({ item }: { item: Article }) {
  return (
    <Link
      href={`/blog/${item.slug}`}
      className="group grid overflow-hidden rounded-[2rem] border border-ink/[0.07] bg-surface lg:grid-cols-12"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-sand lg:col-span-7 lg:aspect-auto lg:min-h-[440px]">
        <ViewTransition name={`article-${item.slug}`} share="morph" default="none">
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src={item.img}
              placeholder="blur"
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        </ViewTransition>
        <span className="absolute left-5 top-5 rounded-full bg-sun px-3 py-1 text-xs font-semibold text-night">Latest</span>
      </div>
      <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-5">
        <div className="flex items-center gap-2 text-sm text-ink/50">
          <span className="rounded-full bg-mint px-2.5 py-0.5 text-xs font-medium text-leaf">{item.tag}</span>
          <span>{item.date}</span>
          <span aria-hidden>·</span>
          <span>{item.read}</span>
        </div>
        <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-balance transition-colors group-hover:text-leaf sm:text-4xl">
          {item.title}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-ink/60">{item.excerpt}</p>
        <span className="mt-8 inline-flex items-center gap-2 self-start rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream transition-colors group-hover:bg-leaf group-hover:text-white">
          Read article
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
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
