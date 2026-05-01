import { CheckCircle2, FileText, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const benefits = [
  'Build ATS-friendly resumes faster',
  'Preview your resume while editing',
  'Prepare cleaner applications with reusable profiles',
];

export default function AuthLayout({ eyebrow, title, description, children, footerText, footerLinkText, footerLinkTo }) {
  return (
    <section className="relative overflow-hidden bg-slate-50 px-4 py-12 transition-colors dark:bg-slate-950 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.24),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(15,23,42,0.10),transparent_32%)]" />
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <aside className="hidden rounded-[2rem] bg-ink p-8 text-white shadow-soft lg:block">
          <div className="mb-10 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-cyan-100">
            <Sparkles size={16} />
            ResumePilot workspace
          </div>

          <div className="space-y-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-200 ring-1 ring-cyan-300/20">
              <FileText size={28} />
            </div>
            <h1 className="max-w-md text-4xl font-black leading-tight tracking-tight">
              Create sharper resumes without starting from a blank page.
            </h1>
            <p className="max-w-lg text-base leading-7 text-slate-300">
              This portfolio phase focuses on polished authentication screens, validation states, and reusable form components for a SaaS product flow.
            </p>
          </div>

          <div className="mt-10 space-y-4">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-slate-100">
                <CheckCircle2 className="text-cyan-300" size={18} />
                {benefit}
              </div>
            ))}
          </div>
        </aside>

        <div className="mx-auto w-full max-w-xl">
          <div className="mb-7 text-center lg:text-left">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-brand-700 dark:text-brand-300">{eyebrow}</p>
            <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">{title}</h2>
            <p className="mt-3 text-base leading-7 text-slate-600">{description}</p>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft transition-colors dark:border-slate-800 dark:bg-slate-900/90 sm:p-8">
            {children}
          </div>

          {footerText && (
            <p className="mt-6 text-center text-sm font-medium text-slate-600 dark:text-slate-300">
              {footerText}{' '}
              <Link to={footerLinkTo} className="font-bold text-brand-700 hover:text-brand-800 dark:text-brand-300 dark:hover:text-brand-200">
                {footerLinkText}
              </Link>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
