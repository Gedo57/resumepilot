import { ArrowRight, Crown } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function UpgradeBanner() {
  return (
    <aside className="rounded-[2rem] border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-6 shadow-soft">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500 text-white">
        <Crown className="h-6 w-6" />
      </div>
      <h2 className="mt-5 text-2xl font-black tracking-tight text-ink">Unlock Career Plus</h2>
      <p className="mt-3 text-sm leading-6 text-slate-600">
        Add unlimited resumes, advanced ATS checks, premium templates, and tailored AI rewrite suggestions.
      </p>
      <Link
        to="/pricing"
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
      >
        Compare plans
        <ArrowRight className="h-4 w-4" />
      </Link>
    </aside>
  );
}
