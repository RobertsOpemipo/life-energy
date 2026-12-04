import { Accent } from '@/components/ui/SectionHeading';
import { images } from '@/lib/site';

export default function VideoBannerSection() {
  return (
    <section id="video" className="scroll-mt-24 px-3 sm:px-4">
      <div className="relative flex h-[480px] items-center justify-center overflow-hidden rounded-[2rem] bg-forest sm:h-[620px]">
        <video
          autoPlay
          loop
          muted
          playsInline
          aria-hidden
          poster={images.solarFarm.src}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-wind-turbines-in-a-field-under-a-clear-blue-sky-42418-large.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-night/45" />
        <h2 className="relative max-w-4xl px-6 text-center text-4xl font-semibold tracking-tight leading-[1.02] text-white sm:text-7xl text-balance">
          Discover independence through the <Accent>power of solar</Accent>
        </h2>
      </div>
    </section>
  );
}
