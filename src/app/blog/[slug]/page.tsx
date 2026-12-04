import type { Metadata } from 'next';
import { ViewTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import PageTransition from '@/components/ui/PageTransition';
import { Eyebrow } from '@/components/ui/SectionHeading';
import { ArticleCard } from '@/components/BlogArticlesSection';
import { articles, getArticle } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      type: 'article',
      images: [{ url: article.img.src, width: article.img.width, height: article.img.height, alt: article.alt }],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const more = articles.filter((a) => a.slug !== slug);

  return (
    <PageTransition>
      {/* Reading progress: a CSS scroll-driven animation, no JavaScript. */}
      <div aria-hidden className="reading-progress fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-sun" />

      <article className="px-4 pb-20 pt-8 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            transitionTypes={['nav-back']}
            className="group inline-flex items-center gap-2 text-sm font-medium text-ink/60 transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            All articles
          </Link>
          <div className="mt-8">
            <Eyebrow>{article.tag}</Eyebrow>
          </div>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl">{article.title}</h1>
          <p className="mt-5 text-xl leading-relaxed text-ink/65">{article.excerpt}</p>
          <p className="mt-6 flex items-center gap-2 text-sm text-ink/50">
            <time>{article.date}</time>
            <span aria-hidden>·</span>
            <span>{article.read}</span>
          </p>
        </div>

        <ViewTransition name={`article-${article.slug}`} share="morph" default="none">
          <div className="relative mx-auto mt-10 aspect-[16/9] max-w-5xl overflow-hidden rounded-[2rem] bg-sand">
            <Image src={article.img} alt={article.alt} placeholder="blur" fill priority sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
          </div>
        </ViewTransition>

        <div className="mx-auto mt-14 max-w-2xl space-y-10">
          {article.body.map((section, i) => (
            <section key={i}>
              {section.heading && <h2 className="mb-4 text-2xl font-semibold tracking-tight">{section.heading}</h2>}
              <div className="space-y-5 text-lg leading-[1.8] text-ink/75">
                {section.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)} className={i === 0 ? 'text-xl leading-relaxed text-ink/85' : undefined}>
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>

      <section className="border-t border-ink/[0.07] section-y px-4 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-semibold tracking-tight">Keep reading</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-6 lg:max-w-4xl">
            {more.map((a) => (
              <ArticleCard key={a.slug} item={a} />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
