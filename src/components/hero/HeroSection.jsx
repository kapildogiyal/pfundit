import HeroBackground from './HeroBackground';
import HeroContent from './HeroContent';
import StructuralEdgeCard from './StructuralEdgeCard';

/**
 * HeroSection
 * Two-column layout:
 *  Left  → HeroContent        (badge, headline, subtext, stats, CTAs)
 *  Right → StructuralEdgeCard (The Structural Edge glass card)
 * Background → HeroBackground  (globe graphic + ambient glows + dot grid)
 */
const HeroSection = () => (
  <section
    id="hero"
    aria-labelledby="hero-headline"
    className="group relative min-h-screen flex items-center overflow-hidden"
  >
    <HeroBackground />

    <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 md:px-12
      pt-32 pb-24 grid lg:grid-cols-[1fr_420px] gap-12 xl:gap-20 items-center">
      {/* Left */}
      <HeroContent />

      {/* Right */}
      <div className="hidden lg:block">
        <StructuralEdgeCard />
      </div>
    </div>
  </section>
);

export default HeroSection;
