import { testimonials } from '../../data/siteData.js';
import SectionHeader from '../ui/SectionHeader.jsx';
import TestimonialCard from '../ui/TestimonialCard.jsx';

export default function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Social proof"
        title="Designed around real application workflows."
        description="Testimonials are placeholder content for presentation. Replace them with real case-study quotes later if needed."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.name} {...testimonial} />
        ))}
      </div>
    </section>
  );
}
