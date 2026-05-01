import { BarChart3, BriefcaseBusiness, FileText, LayoutTemplate } from 'lucide-react';
import { dashboardStats } from '../../data/dashboardData.js';

const icons = [FileText, BarChart3, BriefcaseBusiness, LayoutTemplate];

const toneClasses = {
  brand: 'bg-brand-50 text-brand-700 ring-brand-100',
  green: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
  amber: 'bg-amber-50 text-amber-700 ring-amber-100',
  violet: 'bg-violet-50 text-violet-700 ring-violet-100',
};

export default function StatsCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {dashboardStats.map((stat, index) => {
        const Icon = icons[index];
        return (
          <article key={stat.label} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-500">{stat.label}</p>
                <h3 className="mt-2 text-3xl font-black tracking-tight text-ink">{stat.value}</h3>
              </div>
              <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ring-1 ${toneClasses[stat.tone]}`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-4 text-sm font-semibold text-slate-500">{stat.change}</p>
          </article>
        );
      })}
    </div>
  );
}
