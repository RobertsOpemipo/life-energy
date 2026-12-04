import AnimatedWaveFooter from '@/components/ui/animated-wave-footer';
import FooterCta from '@/components/FooterCta';

export default function FooterSection() {
  return (
    <div className="px-3 sm:px-4 pb-3 pt-24">
      <FooterCta />

      {/* Footer body */}
      <div className="mx-auto mt-3 max-w-7xl">
        <AnimatedWaveFooter />
      </div>
    </div>
  );
}
