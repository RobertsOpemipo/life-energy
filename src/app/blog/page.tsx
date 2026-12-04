import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import { Accent } from '@/components/ui/SectionHeading';
import { ArticleCard } from '@/components/BlogArticlesSection';
import { articles } from '@/lib/site';
import PageTransition from '@/components/ui/PageTransition';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Guides, news and practical advice on making the most of solar energy.',
};

export default function BlogPage() {
  return (
    <PageTransition>
      <>
        <PageHeader
          eyebrow="Articles"
          title={
            <>
              Our interesting <Accent>articles</Accent>
            </>
          }
          description="Guides, news and practical advice on making the most of solar energy."
        />
        <section className="px-4 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3 md:gap-6">
            {articles.map((a) => (
              <ArticleCard key={a.title} item={a} />
            ))}
          </div>
        </section>
      </>
    </PageTransition>
  );
}
