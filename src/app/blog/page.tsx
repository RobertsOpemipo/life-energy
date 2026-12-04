import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import { Accent } from '@/components/ui/SectionHeading';
import { ArticleCard, FeaturedArticle } from '@/components/BlogArticlesSection';
import { articles } from '@/lib/site';
import PageTransition from '@/components/ui/PageTransition';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Guides, news and practical advice on making the most of solar energy.',
};

const [featured, ...rest] = articles;

export default function BlogPage() {
  return (
    <PageTransition>
      <>
        <PageHeader
          time="18:45"
          eyebrow="Articles"
          title={
            <>
              Our interesting <Accent>articles</Accent>
            </>
          }
          description="Guides, news and practical advice on making the most of solar energy."
        />
        <section className="px-4 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <FeaturedArticle item={featured} />
            <h2 className="mt-20 text-sm font-medium text-ink/50">More articles</h2>
            <div className="mt-6 grid gap-10 md:grid-cols-2 md:gap-6">
              {rest.map((a) => (
                <ArticleCard key={a.slug} item={a} />
              ))}
            </div>
          </div>
        </section>
      </>
    </PageTransition>
  );
}
