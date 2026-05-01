import { Eye, Sparkles } from 'lucide-react';
import Button from '../ui/Button.jsx';
import Card from '../ui/Card.jsx';

export default function TemplatePreviewCard({ template, onPreview }) {
  return (
    <Card className="group overflow-hidden">
      <div className="m-4 rounded-[1.75rem] border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-4 transition group-hover:border-brand-200">
        <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
          <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <div className="h-3 w-28 rounded-full bg-ink" />
              <div className="mt-2 h-2 w-20 rounded-full bg-slate-200" />
            </div>
            <div className="rounded-full bg-brand-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-brand-700">
              {template.category}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-5 gap-3">
            <div className="col-span-2 space-y-2">
              <div className="h-20 rounded-xl bg-slate-100" />
              <div className="h-2 rounded-full bg-slate-300" />
              <div className="h-2 w-4/5 rounded-full bg-slate-200" />
              <div className="h-2 w-2/3 rounded-full bg-slate-200" />
            </div>
            <div className="col-span-3 space-y-3">
              <div className="space-y-2">
                <div className="h-2.5 w-24 rounded-full bg-slate-400" />
                <div className="h-2 rounded-full bg-slate-200" />
                <div className="h-2 w-5/6 rounded-full bg-slate-200" />
              </div>
              <div className="space-y-2">
                <div className="h-2.5 w-20 rounded-full bg-slate-400" />
                <div className="h-2 rounded-full bg-slate-200" />
                <div className="h-2 w-3/4 rounded-full bg-slate-200" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="h-7 rounded-lg bg-slate-100" />
                <div className="h-7 rounded-lg bg-slate-100" />
                <div className="h-7 rounded-lg bg-slate-100" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-black uppercase tracking-[0.18em] text-brand-700">{template.tag}</span>
            <h3 className="mt-2 text-xl font-black text-ink">{template.name}</h3>
          </div>
          <div className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-700">
            <Sparkles className="h-3.5 w-3.5" />
            {template.atsScore}% ATS
          </div>
        </div>

        <p className="mt-3 text-sm leading-6 text-slate-600">{template.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {template.bestFor.slice(0, 2).map((role) => (
            <span key={role} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
              {role}
            </span>
          ))}
        </div>

        <div className="mt-5 flex gap-3">
          <Button to={`/builder?template=${template.id}`} className="flex-1" size="sm">
            Use template
          </Button>
          <button
            type="button"
            onClick={() => onPreview(template)}
            className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-bold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
          >
            <Eye className="h-4 w-4" />
            Preview
          </button>
        </div>
      </div>
    </Card>
  );
}
