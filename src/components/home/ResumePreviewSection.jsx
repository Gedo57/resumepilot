import { ArrowRight, Sparkles } from 'lucide-react';
import Button from '../ui/Button.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';

export default function ResumePreviewSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeader
          align="left"
          eyebrow="Live preview concept"
          title="Edit content on the left. See a polished resume on the right."
          description="Phase 1 includes the visual product preview. Later phases can turn this into a real builder with localStorage, dynamic sections, templates, and export preparation."
        />

        <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-soft">
          <div className="mb-5 flex items-center justify-between rounded-3xl bg-slate-950 p-4 text-white">
            <div>
              <p className="text-sm font-bold text-brand-200">AI suggestion</p>
              <p className="mt-1 text-sm text-slate-300">Make the achievement measurable.</p>
            </div>
            <Sparkles className="text-brand-200" />
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Input</p>
              <div className="mt-5 space-y-4">
                <div>
                  <label className="text-sm font-bold text-slate-700">Role title</label>
                  <div className="mt-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500">Frontend Developer</div>
                </div>
                <div>
                  <label className="text-sm font-bold text-slate-700">Achievement</label>
                  <div className="mt-2 min-h-28 rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-500">
                    Built reusable UI components and improved dashboard usability.
                  </div>
                </div>
                <Button variant="secondary" className="w-full">Improve bullet <ArrowRight size={16} /></Button>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5">
              <div className="border-b border-slate-200 pb-4">
                <div className="h-4 w-36 rounded-full bg-ink" />
                <div className="mt-2 h-2.5 w-44 rounded-full bg-slate-200" />
              </div>
              <div className="mt-5">
                <div className="h-3 w-28 rounded-full bg-brand-500" />
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
                  <li>• Built reusable React UI components to standardize dashboard layouts and reduce repeated interface work.</li>
                  <li>• Improved navigation clarity across analytics, tables, and settings workflows.</li>
                  <li>• Delivered responsive layouts with clear empty states and reusable data sections.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
