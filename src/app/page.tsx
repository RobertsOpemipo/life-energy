import HeroSection from '@/components/HeroSection';
import LogoMarquee from '@/components/LogoMarquee';
import ServicesSection from '@/components/ServicesSection';
import WhyUsSection from '@/components/WhyUsSection';
import WorkingStepsSection from '@/components/WorkingStepsSection';
import PortfolioSection from '@/components/PortfolioSection';
import VideoBannerSection from '@/components/VideoBannerSection';
import FaqSection from '@/components/FaqSection';
import BlogArticlesSection from '@/components/BlogArticlesSection';
import PageTransition from '@/components/ui/PageTransition';

export default function HomePage() {
  return (
    <PageTransition>
      <>
        <HeroSection />
        <LogoMarquee />
        <ServicesSection />
        <WhyUsSection />
        <WorkingStepsSection />
        <VideoBannerSection />
        <PortfolioSection />
        <FaqSection />
        <BlogArticlesSection />
      </>
    </PageTransition>
  );
}
