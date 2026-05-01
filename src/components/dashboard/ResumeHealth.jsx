import { resumeHealth } from '../../data/dashboardData.js';

export default function ResumeHealth() {
  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
      <div className="mb-5">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-600">Quality scan</p>
        <h2 className="mt-2 text-2xl font-black tracking-tight text-ink">Resume health</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">A compact snapshot of the active resume readiness signals.</p>
      </div>
      <div className="space-y-5">
        {resumeHealth.map((item) => (
          <div key={item.label}>
            <div className="mb-2 flex items-center justify-between text-sm font-bold text-ink">
              <span>{item.label}</span>
              <span>{item.value}%</span>
            </div>
            <div className="h-3 rounded-full bg-slate-100">
              <div className="h-3 rounded-full bg-brand-500" style={{ width: `${item.value}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
