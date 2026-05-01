import { steps } from '../../data/siteData.js';
import SectionHeader from '../ui/SectionHeader.jsx';

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Workflow"
          title="From rough notes to a cleaner resume."
          description="The product flow is intentionally simple: collect information, improve the content, and prepare the final document."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="relative rounded-3xl border border-slate-200 bg-slate-50 p-8">
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-xl font-black text-brand-200">
                0{index + 1}
              </div>
              <h3 className="text-xl font-black text-ink">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
