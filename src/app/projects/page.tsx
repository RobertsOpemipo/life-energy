import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import { Accent } from '@/components/ui/SectionHeading';
import PageTransition from '@/components/ui/PageTransition';
import ProjectsGrid from '@/components/ProjectsGrid';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Case studies of LifeEnergy installations, from family homes to a 4.8 MW solar farm.',
};

export default function ProjectsPage() {
  return (
    <PageTransition>
      <PageHeader
          time="15:00"
        eyebrow="Case studies"
        title={
          <>
            Projects powered <Accent>by the sun</Accent>
          </>
        }
        description="Every roof and every site is different. Here is how we solved the tricky parts on a few of our favourite installs."
      />
      <section className="px-4 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <ProjectsGrid />
        </div>
      </section>
    </PageTransition>
  );
}
