import { FEATURES } from '@/constants';
import FeatureTile from './feature-tile';
import SectionHeading from './section-heading';

export default function FeaturesSection() {
  return (
    <section id="features" aria-labelledby="features-title" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
      <SectionHeading
        id="features-title"
        title="Everything you need to master your WiFi."
        lead="Six tools in one small app. Each one starts working the minute you open it."
        isCentered
      />
      <ul className="mt-16 grid gap-4 lg:grid-cols-12">
        {FEATURES.map((feature) => (
          <FeatureTile key={feature.id} feature={feature} />
        ))}
      </ul>
    </section>
  );
}
