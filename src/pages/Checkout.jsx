import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, CreditCard, LockKeyhole, ShieldCheck } from 'lucide-react';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import { pricingPlans } from '../data/pricingData.js';
import { getDemoUser, getSafeRedirectPath, isDemoAuthenticated } from '../utils/auth.js';

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export default function Checkout() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [isPaid, setIsPaid] = useState(false);

  const billingCycle = searchParams.get('billing') === 'yearly' ? 'yearly' : 'monthly';
  const planId = searchParams.get('plan') || 'pro';

  const selectedPlan = useMemo(() => {
    return pricingPlans.find((plan) => plan.id === planId && plan.monthlyPrice > 0) || pricingPlans.find((plan) => plan.id === 'pro');
  }, [planId]);

  const currentUser = getDemoUser();
  const price = billingCycle === 'yearly' ? selectedPlan.yearlyPrice : selectedPlan.monthlyPrice;
  const period = billingCycle === 'yearly' ? 'yearly' : 'monthly';
  const loginRedirect = `/checkout?plan=${selectedPlan.id}&billing=${billingCycle}`;

  useEffect(() => {
    if (!isDemoAuthenticated()) {
      navigate(`/login?redirect=${encodeURIComponent(getSafeRedirectPath(loginRedirect, '/pricing'))}`, { replace: true });
    }
  }, [loginRedirect, navigate]);

  function handlePaymentSubmit(event) {
    event.preventDefault();

    window.localStorage.setItem(
      'resumepilot-selected-plan',
      JSON.stringify({ planId: selectedPlan.id, billingCycle, paidAt: new Date().toISOString() }),
    );

    setIsPaid(true);
  }

  if (!currentUser) {
    return null;
  }

  return (
    <section className="bg-slate-50 py-16 dark:bg-slate-950 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link to="/pricing" className="inline-flex items-center gap-2 text-sm font-black text-slate-600 transition hover:text-brand-700 dark:text-slate-300 dark:hover:text-brand-300">
          <ArrowLeft size={17} />
          Back to pricing
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="p-6 sm:p-8">
            <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.18em] text-brand-700 dark:text-brand-300">Secure checkout</p>
                <h1 className="mt-3 text-3xl font-black tracking-tight text-ink dark:text-white">Complete your {selectedPlan.name} subscription.</h1>
                <p className="mt-3 max-w-2xl text-sm font-semibold leading-6 text-slate-600 dark:text-slate-300">
                  This is a portfolio demo payment gateway. The form simulates the paid-plan flow after local login, without sending real card data.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-black text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-200">
                <ShieldCheck size={17} />
                Logged in
              </div>
            </div>

            {isPaid ? (
              <div className="mt-8 rounded-[1.75rem] border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-400/30 dark:bg-emerald-400/10">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white">
                    <CheckCircle2 size={25} />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-emerald-900 dark:text-emerald-100">Payment simulated successfully.</h2>
                    <p className="mt-2 text-sm font-semibold leading-6 text-emerald-800 dark:text-emerald-200">
                      ResumePilot now stores your selected plan in localStorage. You can continue to the dashboard or open the resume builder.
                    </p>
                    <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                      <Button to="/dashboard">Go to dashboard</Button>
                      <Button to="/builder" variant="secondary">Open builder</Button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handlePaymentSubmit} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="space-y-2 sm:col-span-2">
                    <span className="text-sm font-black text-slate-700 dark:text-slate-200">Cardholder name</span>
                    <input
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 outline-none transition focus:border-brand-400 focus:ring-4 focus:ring-brand-100 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:ring-brand-400/10"
                      placeholder="Ahmed Mostafa"
                      defaultValue={currentUser.name}
                    />
                  </label>

                  <label className="space-y-2 sm:col-span-2">
                    <span className="text-sm font-black text-slate-700 dark:text-slate-200">Card number</span>
                    <div className="relative">
                      <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm font-semibold text-slate-800 outline-none transition focus:border-brand-400 focus:ring-4 focus:ring-brand-100 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:ring-brand-400/10"
                        placeholder="4242 4242 4242 4242"
                        inputMode="numeric"
                      />
                    </div>
                  </label>

                  <label className="space-y-2">
                    <span className="text-sm font-black text-slate-700 dark:text-slate-200">Expiry date</span>
                    <input
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 outline-none transition focus:border-brand-400 focus:ring-4 focus:ring-brand-100 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:ring-brand-400/10"
                      placeholder="12/29"
                    />
                  </label>

                  <label className="space-y-2">
                    <span className="text-sm font-black text-slate-700 dark:text-slate-200">CVC</span>
                    <input
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 outline-none transition focus:border-brand-400 focus:ring-4 focus:ring-brand-100 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:ring-brand-400/10"
                      placeholder="123"
                      inputMode="numeric"
                    />
                  </label>
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Pay {formatCurrency(price)} now
                </Button>

                <p className="flex items-center justify-center gap-2 text-center text-xs font-bold text-slate-500 dark:text-slate-400">
                  <LockKeyhole size={15} />
                  Demo checkout only. No real payment is processed.
                </p>
              </form>
            )}
          </Card>

          <aside className="space-y-5">
            <Card className="p-6">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-brand-700 dark:text-brand-300">Order summary</p>
              <div className="mt-5 rounded-[1.5rem] border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-black text-ink dark:text-white">{selectedPlan.name}</h2>
                    <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">Billed {period}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black text-ink dark:text-white">{formatCurrency(price)}</p>
                    <p className="text-xs font-bold text-slate-500 dark:text-slate-400">USD</p>
                  </div>
                </div>

                <div className="mt-5 h-px bg-slate-200 dark:bg-slate-800" />

                <ul className="mt-5 space-y-3">
                  {selectedPlan.features.slice(0, 5).map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm font-semibold text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="mt-0.5 shrink-0 text-brand-700 dark:text-brand-300" size={16} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-black text-ink dark:text-white">Local auth behavior</h3>
              <p className="mt-2 text-sm font-semibold leading-6 text-slate-600 dark:text-slate-300">
                Once you log in with the demo account, ResumePilot keeps the user session in localStorage. Returning to Pricing and selecting a paid plan now opens checkout directly.
              </p>
            </Card>
          </aside>
        </div>
      </div>
    </section>
  );
}
