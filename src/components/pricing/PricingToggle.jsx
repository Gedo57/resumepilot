export default function PricingToggle({ billingCycle, onChange }) {
  const isYearly = billingCycle === 'yearly';

  return (
    <div className="mx-auto mt-8 flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white p-1 shadow-soft">
      <button
        type="button"
        onClick={() => onChange('monthly')}
        className={`rounded-full px-5 py-2 text-sm font-bold transition ${
          !isYearly ? 'bg-ink text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
        }`}
      >
        Monthly
      </button>
      <button
        type="button"
        onClick={() => onChange('yearly')}
        className={`rounded-full px-5 py-2 text-sm font-bold transition ${
          isYearly ? 'bg-ink text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
        }`}
      >
        Yearly
        <span className="ml-2 rounded-full bg-cyan-100 px-2 py-0.5 text-[11px] font-black text-brand-800">
          Save 33%
        </span>
      </button>
    </div>
  );
}
