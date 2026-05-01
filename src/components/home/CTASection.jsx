import { ArrowRight } from 'lucide-react';
import Button from '../ui/Button.jsx';

export default function CTASection() {
  return (
    <section className="px-4 pb-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-14 text-center text-white shadow-glow sm:px-10">
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-brand-200">Ready for Phase 2</p>
        <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-black tracking-tight sm:text-5xl">
          A SaaS landing page that can grow into a complete resume builder.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-300">
          Next phases can add pricing, authentication UI, dashboard cards, the real resume builder flow, and a strong README for portfolio presentation.
        </p>
        <div className="mt-8 flex justify-center">
          <Button to="/register" variant="secondary" size="lg">Start free <ArrowRight size={18} /></Button>
        </div>
      </div>
    </section>
  );
}
