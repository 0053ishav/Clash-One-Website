import { SiteFooter } from "../components/layout/SiteFooter";
import { SiteHeader } from "../components/layout/SiteHeader";
import { Seo } from "../components/seo/Seo";
import { homeStructuredData } from "../components/seo/structuredData";
import { ScrollProgress } from "../components/scroll/ScrollProgress";
import { ClosingSection } from "../components/sections/ClosingSection";
import { FeatureSection } from "../components/sections/FeatureSection";
import { HeroSection } from "../components/sections/HeroSection";
import { JourneySection } from "../components/sections/JourneySection";
import { APP_ROUTES } from "../routes";

export function HomePage() {
  return (
    <>
      <Seo title="Clash One – Clash of Clans Upgrade Tracker & Village Progress" description="Track Clash of Clans builders, upgrades, heroes, troops and village progression. Import your village data and manage your progress with Clash One for Android." path={APP_ROUTES.home} structuredData={homeStructuredData} />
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
