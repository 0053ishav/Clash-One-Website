import { SiteFooter } from "../components/layout/SiteFooter";
import { SiteHeader } from "../components/layout/SiteHeader";
import { ScrollProgress } from "../components/scroll/ScrollProgress";
import { ClosingSection } from "../components/sections/ClosingSection";
import { FeatureSection } from "../components/sections/FeatureSection";
import { HeroSection } from "../components/sections/HeroSection";
import { JourneySection } from "../components/sections/JourneySection";

export function HomePage() {
  return (
    <>
      <ScrollProgress />
      <SiteHeader />
      <main>
        <HeroSection />
        <JourneySection />
        <FeatureSection />
        <ClosingSection />
      </main>
      <SiteFooter />
    </>
  );
}
