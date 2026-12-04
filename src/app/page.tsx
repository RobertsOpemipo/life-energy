import HeroSection from '@/components/HeroSection';
import LogoMarquee from '@/components/LogoMarquee';
import ServicesSection from '@/components/ServicesSection';
import WhyUsSection from '@/components/WhyUsSection';
import WorkingStepsSection from '@/components/WorkingStepsSection';
import PortfolioSection from '@/components/PortfolioSection';
import VideoBannerSection from '@/components/VideoBannerSection';
import FaqSection from '@/components/FaqSection';
import BlogArticlesSection from '@/components/BlogArticlesSection';
import DayMarker from '@/components/DayMarker';
import SunJourney from '@/components/SunJourney';
import PageTransition from '@/components/ui/PageTransition';

/*
 * The home page tells the story of one day with solar: sunrise in the hero, a sun that crosses
 * the page behind the sections as you scroll, a time-of-day marker for each chapter, and night
 * (with the battery taking over) in the footer.
 */
export default function HomePage() {
  return (
    <PageTransition>
      <HeroSection />
      <SunJourney trackId="day" />
      <div id="day" className="day-track relative z-[1]">
        <LogoMarquee />
        <DayMarker time="07:00" label="Morning" caption="The panels wake up with the first light" />
        <ServicesSection />
        <DayMarker time="10:00" label="Late morning" caption="Output climbs — see what your roof could make" />
        <WhyUsSection />
        <DayMarker time="12:30" label="Midday" caption="Peak sun, peak output" />
        <WorkingStepsSection />
        <VideoBannerSection />
        <DayMarker time="15:00" label="Afternoon" caption="Still generating, still saving" />
        <PortfolioSection />
        <DayMarker time="17:30" label="Golden hour" caption="Output eases off as the light warms" />
        <FaqSection />
        <DayMarker time="19:00" label="Sunset" caption="The sun goes down; the savings keep counting" />
        <BlogArticlesSection />
        <DayMarker time="22:00" label="Night" caption="Your battery takes over until sunrise" />
      </div>
    </PageTransition>
  );
}
