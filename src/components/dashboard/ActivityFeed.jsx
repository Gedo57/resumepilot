import { CheckCircle2 } from 'lucide-react';
import { activityItems } from '../../data/dashboardData.js';

export default function ActivityFeed() {
  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
      <div className="mb-5">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-600">Activity</p>
        <h2 className="mt-2 text-2xl font-black tracking-tight text-ink">Recent updates</h2>
      </div>
      <div className="space-y-4">
        {activityItems.map((item) => (
          <div key={item.id} className="flex gap-3 rounded-2xl bg-slate-50 p-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-brand-600" />
            <div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <h3 className="font-bold text-ink">{item.title}</h3>
                <span className="text-xs font-semibold text-slate-400">{item.time}</span>
              </div>
              <p className="mt-1 text-sm leading-6 text-slate-600">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
