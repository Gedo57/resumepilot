import { CheckCircle2, X } from 'lucide-react';
import Button from '../ui/Button.jsx';

export default function TemplateModal({ template, onClose }) {
  if (!template) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 px-4 py-8 backdrop-blur-sm" role="dialog" aria-modal="true">
      <div className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[2rem] bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-700">Template preview</p>
            <h2 className="mt-1 text-2xl font-black text-ink">{template.name}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-ink"
            aria-label="Close template preview"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid gap-8 p-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[1.5rem] bg-slate-100 p-5">
            <div className="min-h-[520px] rounded-xl bg-white p-8 shadow-soft">
              <div className="border-b border-slate-200 pb-6">
                <div className="h-5 w-56 rounded-full bg-ink" />
                <div className="mt-3 h-3 w-72 rounded-full bg-slate-200" />
                <div className="mt-2 h-3 w-44 rounded-full bg-slate-200" />
              </div>

              <div className="mt-6 grid grid-cols-5 gap-8">
                <aside className="col-span-2 space-y-6">
                  <div>
                    <div className="h-3 w-24 rounded-full bg-brand-600" />
                    <div className="mt-3 space-y-2">
                      <div className="h-2 rounded bg-slate-200" />
                      <div className="h-2 w-5/6 rounded bg-slate-200" />
                      <div className="h-2 w-4/5 rounded bg-slate-200" />
                    </div>
                  </div>
                  <div>
                    <div className="h-3 w-20 rounded-full bg-brand-600" />
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <div className="h-7 rounded bg-slate-100" />
                      <div className="h-7 rounded bg-slate-100" />
                      <div className="h-7 rounded bg-slate-100" />
                      <div className="h-7 rounded bg-slate-100" />
                    </div>
                  </div>
                </aside>

                <main className="col-span-3 space-y-6">
                  {[1, 2, 3].map((item) => (
                    <div key={item}>
                      <div className="h-3 w-28 rounded-full bg-slate-700" />
                      <div className="mt-3 space-y-2">
                        <div className="h-2 rounded bg-slate-200" />
                        <div className="h-2 w-11/12 rounded bg-slate-200" />
                        <div className="h-2 w-4/5 rounded bg-slate-200" />
                      </div>
                    </div>
                  ))}
                </main>
              </div>
            </div>
          </div>

          <div className="self-start">
            <span className="rounded-full bg-brand-50 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-brand-700">
              {template.category} · {template.accent}
            </span>
            <p className="mt-5 text-base leading-8 text-slate-600">{template.description}</p>

            <div className="mt-6 rounded-2xl bg-slate-50 p-5">
              <h3 className="font-black text-ink">Best for</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {template.bestFor.map((role) => (
                  <span key={role} className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-600 ring-1 ring-slate-200">
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-slate-50 p-5">
              <h3 className="font-black text-ink">Included sections</h3>
              <div className="mt-4 space-y-3">
                {template.sections.map((section) => (
                  <div key={section} className="flex items-center gap-3 text-sm font-bold text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    {section}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button to={`/builder?template=${template.id}`} className="flex-1" onClick={onClose}>
                Use this template
              </Button>
              <Button variant="secondary" className="flex-1" onClick={onClose}>
                Keep browsing
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
