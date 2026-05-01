import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { heroBadges } from '../../data/siteData.js';
import Badge from '../ui/Badge.jsx';
import Button from '../ui/Button.jsx';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white transition-colors dark:bg-slate-950">
      <div className="absolute inset-0 bg-hero-grid bg-[size:32px_32px] opacity-70 dark:opacity-20" />
      <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-brand-200 blur-3xl opacity-40 dark:bg-brand-500 dark:opacity-20" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
        <div>
          <div className="mb-6 flex flex-wrap gap-3">
            {heroBadges.map(({ label, icon: Icon }) => (
              <Badge key={label}><Icon size={14} /> {label}</Badge>
            ))}
          </div>

          <h1 className="max-w-4xl text-5xl font-black tracking-tight text-ink sm:text-6xl lg:text-7xl">
            Build a sharper resume without fighting the blank page.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            ResumePilot is a modern AI resume builder concept that helps job seekers structure experience, improve bullet points, and prepare cleaner ATS-friendly applications.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button to="/register" size="lg">Start building <ArrowRight size={18} /></Button>
            <Button href="#preview" variant="secondary" size="lg">View preview</Button>
          </div>

          <div className="mt-8 grid gap-3 text-sm font-semibold text-slate-700 sm:grid-cols-3">
            {['No credit card required', 'ATS-friendly layout', 'Portfolio-ready UI'].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 className="text-brand-600" size={18} />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="relative" id="preview">
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-brand-200 via-white to-slate-200 blur-2xl opacity-80" />
          <div className="relative rounded-[2rem] border border-slate-200 bg-white p-4 shadow-glow dark:border-slate-800 dark:bg-slate-900">
            <div className="rounded-[1.5rem] bg-slate-950 p-4 text-white">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-brand-200">Resume score</p>
                  <p className="text-3xl font-black">86%</p>
                </div>
                <span className="rounded-full bg-brand-300 px-3 py-1 text-xs font-bold text-ink">Improved</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {['Clarity', 'Keywords', 'Impact'].map((label, index) => (
                  <div key={label} className="rounded-2xl bg-white/10 p-3">
                    <p className="text-xs text-slate-300">{label}</p>
                    <div className="mt-3 h-2 rounded-full bg-white/10">
                      <div className="h-2 rounded-full bg-brand-300" style={{ width: `${78 + index * 7}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-[0.75fr_1.25fr]">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Builder</p>
                <div className="mt-4 space-y-3">
                  {['Personal Info', 'Experience', 'Skills', 'Projects'].map((item, index) => (
                    <div key={item} className={`rounded-2xl px-4 py-3 text-sm font-bold ${index === 1 ? 'bg-ink text-white' : 'bg-white text-slate-700 dark:bg-slate-900 dark:text-slate-200'}`}>
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
                <div className="mb-5">
                  <div className="h-4 w-40 rounded-full bg-slate-900" />
                  <div className="mt-2 h-2.5 w-56 rounded-full bg-slate-200" />
                </div>
                <div className="space-y-4">
                  {[1, 2, 3].map((item) => (
                    <div key={item}>
                      <div className="h-3 w-32 rounded-full bg-brand-500" />
                      <div className="mt-3 space-y-2">
                        <div className="h-2.5 rounded-full bg-slate-200" />
                        <div className="h-2.5 w-5/6 rounded-full bg-slate-100" />
                        <div className="h-2.5 w-4/6 rounded-full bg-slate-100" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
