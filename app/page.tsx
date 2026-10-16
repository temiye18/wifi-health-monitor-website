import {
  DownloadSection,
  FaqSection,
  FeaturesSection,
  ForecastsSection,
  HeroSection,
  PrivacySection,
  ProblemSection,
  SetupSection,
  ShowcaseSection,
  SiteFooter,
  SiteNav,
  SpecSection,
} from '@/components';

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <HeroSection />
        <ProblemSection />
        <FeaturesSection />
        <ShowcaseSection />
        <ForecastsSection />
        <PrivacySection />
        <SetupSection />
        <SpecSection />
        <FaqSection />
        <DownloadSection />
      </main>
      <SiteFooter />
    </>
  );
}
