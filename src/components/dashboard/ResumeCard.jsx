import { Copy, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const statusStyles = {
  Ready: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
  'Needs review': 'bg-amber-50 text-amber-700 ring-amber-100',
  Draft: 'bg-slate-100 text-slate-700 ring-slate-200',
};

export default function ResumeCard({ resume }) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-soft">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-full px-3 py-1 text-xs font-bold ring-1 ${statusStyles[resume.status]}`}>
              {resume.status}
            </span>
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700 ring-1 ring-brand-100">
              {resume.template}
            </span>
          </div>
          <h3 className="mt-4 text-xl font-black tracking-tight text-ink">{resume.title}</h3>
          <p className="mt-1 text-sm font-semibold text-slate-500">Target: {resume.targetRole}</p>
          <p className="mt-3 text-sm text-slate-500">Updated {resume.updatedAt}</p>
        </div>

        <div className="min-w-[150px] rounded-2xl bg-slate-50 p-4">
          <div className="flex items-center justify-between text-sm font-bold text-ink">
            <span>ATS</span>
            <span>{resume.atsScore}%</span>
          </div>
          <div className="mt-3 h-2.5 rounded-full bg-slate-200">
            <div className="h-2.5 rounded-full bg-brand-500" style={{ width: `${resume.atsScore}%` }} />
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Link
          to="/builder"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-bold text-white transition hover:bg-slate-800"
        >
          <ExternalLink className="h-4 w-4" />
          Open
        </Link>
        <button className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50">
          <Copy className="h-4 w-4" />
          Duplicate
        </button>
      </div>
    </article>
  );
}
