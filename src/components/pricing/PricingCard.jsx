import { Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button.jsx';
import Card from '../ui/Card.jsx';
import { isDemoAuthenticated } from '../../utils/auth.js';

export default function PricingCard({ plan, billingCycle }) {
  const navigate = useNavigate();
  const isYearly = billingCycle === 'yearly';
  const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
  const period = plan.monthlyPrice === 0 ? plan.period : isYearly ? 'per year' : plan.period;

  function handleChoosePlan() {
    const checkoutPath = `/checkout?plan=${plan.id}&billing=${billingCycle}`;

    if (plan.monthlyPrice === 0) {
      navigate(isDemoAuthenticated() ? '/dashboard' : `/register?redirect=${encodeURIComponent('/dashboard')}`);
      return;
    }

    if (isDemoAuthenticated()) {
      navigate(checkoutPath);
      return;
    }

    navigate(`/login?redirect=${encodeURIComponent(checkoutPath)}`);
  }

  return (
    <Card
      className={`relative flex h-full flex-col p-7 transition duration-200 hover:-translate-y-1 ${
        plan.featured ? 'border-brand-400 bg-slate-950 text-white shadow-glow ring-2 ring-brand-300' : ''
      }`}
    >
      {plan.featured && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-brand-400 px-4 py-1 text-xs font-black uppercase tracking-[0.18em] text-slate-950">
          Best value
        </div>
      )}

      <div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className={`text-sm font-black uppercase tracking-[0.18em] ${plan.featured ? 'text-brand-200' : 'text-brand-700'}`}>
              {plan.badge}
            </p>
            <h3 className={`mt-3 text-2xl font-black ${plan.featured ? 'text-white' : 'text-ink dark:text-white'}`}>{plan.name}</h3>
          </div>
        </div>

        <p className={`mt-4 min-h-16 text-sm leading-6 ${plan.featured ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'}`}>{plan.description}</p>

        <div className="mt-7 flex items-end gap-2">
          <span className={`text-5xl font-black tracking-tight ${plan.featured ? 'text-white' : 'text-ink dark:text-white'}`}>${price}</span>
          <span className={`pb-2 text-sm font-semibold ${plan.featured ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'}`}>/{period}</span>
        </div>

        {isYearly && plan.monthlyPrice > 0 && (
          <p className={`mt-2 text-sm font-semibold ${plan.featured ? 'text-brand-200' : 'text-brand-700 dark:text-brand-300'}`}>
            Equivalent to ${Math.round(plan.yearlyPrice / 12)}/month, billed yearly.
          </p>
        )}
      </div>

      <Button type="button" onClick={handleChoosePlan} variant={plan.featured ? 'secondary' : 'primary'} className="mt-8 w-full">
        {plan.cta}
      </Button>

      <ul className="mt-8 space-y-4">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-3 text-sm font-semibold">
            <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${plan.featured ? 'bg-brand-300 text-slate-950' : 'bg-cyan-100 text-brand-800'}`}>
              <Check size={14} strokeWidth={3} />
            </span>
            <span className={plan.featured ? 'text-slate-200' : 'text-slate-700 dark:text-slate-300'}>{feature}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
