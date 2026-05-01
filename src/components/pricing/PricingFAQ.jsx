import { pricingFaqs } from '../../data/faqData.js';
import Card from '../ui/Card.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';

export default function PricingFAQ() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="FAQ"
        title="Common questions before upgrading."
        description="The product is presented as a realistic SaaS interface while keeping the implementation front-end focused."
      />

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {pricingFaqs.map((item) => (
          <Card key={item.question} className="p-6">
            <h3 className="text-lg font-black text-ink">{item.question}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{item.answer}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
