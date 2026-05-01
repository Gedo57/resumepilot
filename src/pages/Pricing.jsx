import { useState } from 'react';
import { ArrowRight, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import PricingCard from '../components/pricing/PricingCard.jsx';
import PricingComparison from '../components/pricing/PricingComparison.jsx';
import PricingFAQ from '../components/pricing/PricingFAQ.jsx';
import PricingToggle from '../components/pricing/PricingToggle.jsx';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import { pricingPlans } from '../data/pricingData.js';

const highlights = [
  { icon: Sparkles, text: 'AI-assisted resume wording UI' },
  { icon: ShieldCheck, text: 'ATS-focused feature structure' },
  { icon: Zap, text: 'Fast front-end SaaS flow' },
];

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState('monthly');

  return (
    <>
      <section className="relative overflow-hidden bg-hero-grid bg-[length:28px_28px]">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50 via-white to-slate-50" />
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <Badge>Transparent pricing</Badge>
            <h1 className="mt-6 text-4xl font-black tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Build stronger resumes without complicated pricing.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              ResumePilot uses a simple SaaS pricing model designed around real job-search needs: quick starts, serious applications, and multi-role career tracking.
            </p>

            <PricingToggle billingCycle={billingCycle} onChange={setBillingCycle} />

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {highlights.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm">
                  <Icon size={16} className="text-brand-700" />
                  {text}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.id} plan={plan} billingCycle={billingCycle} />
            ))}
          </div>
        </div>
      </section>

      <PricingComparison />
      <PricingFAQ />

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-12 text-center shadow-glow sm:px-10 lg:px-16">
          <SectionHeader
            eyebrow="Ready to build?"
            tone="light"
            title="Start with the free plan, then upgrade when your job search needs more structure."
            description="This CTA closes the pricing flow and gives the page a realistic conversion endpoint for the portfolio demo."
          />
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to="/register" variant="secondary" size="lg">
              Create free account <ArrowRight size={18} />
            </Button>
            <Button to="/dashboard" variant="darkGhost" size="lg">
              View dashboard preview
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
