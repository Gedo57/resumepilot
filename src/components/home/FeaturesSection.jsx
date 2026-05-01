import { features } from '../../data/siteData.js';
import FeatureCard from '../ui/FeatureCard.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';

export default function FeaturesSection() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Core features"
        title="Everything a focused resume workflow needs."
        description="A clean SaaS product experience built around writing, reviewing, organizing, and presenting career documents."
      />
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </section>
  );
}
