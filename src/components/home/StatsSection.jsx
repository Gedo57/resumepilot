import { stats } from '../../data/siteData.js';

export default function StatsSection() {
  return (
    <section className="border-y border-slate-200 bg-slate-950 py-8 text-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center sm:text-left">
            <p className="text-3xl font-black text-brand-200">{stat.value}</p>
            <p className="mt-1 text-sm font-medium text-slate-300">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
