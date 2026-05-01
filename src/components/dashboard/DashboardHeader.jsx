import { Link } from 'react-router-dom';
import { FileText, Plus, Sparkles } from 'lucide-react';
import Button from '../ui/Button.jsx';

export default function DashboardHeader() {
  return (
    <div className="overflow-hidden rounded-[2rem] bg-ink text-white shadow-soft">
      <div className="relative px-6 py-8 sm:px-8 lg:px-10">
        <div className="absolute right-0 top-0 h-52 w-52 rounded-full bg-brand-400/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-40 w-40 rounded-full bg-white/10 blur-3xl" />

        <div className="relative grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-brand-100">
              <Sparkles className="h-4 w-4" />
              Workspace overview
            </div>
            <h1 className="max-w-3xl text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
              Build, review, and manage resumes from one focused dashboard.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300">
              Track resume quality, continue drafts, monitor ATS readiness, and jump back into the builder without losing context.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button to="/builder" variant="secondary">
                <Plus className="h-4 w-4" />
                Create new resume
              </Button>
              <Button to="/pricing" variant="darkGhost">
                View upgrade options
              </Button>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-400 text-ink">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-slate-300">Current focus</p>
                <h2 className="text-lg font-black">Technical Game Designer Resume</h2>
              </div>
            </div>
            <div className="mt-5 rounded-2xl bg-white p-4 text-ink">
              <div className="flex items-center justify-between text-sm font-semibold">
                <span>ATS readiness</span>
                <span>92%</span>
              </div>
              <div className="mt-3 h-3 rounded-full bg-slate-100">
                <div className="h-3 w-[92%] rounded-full bg-brand-500" />
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Strong keyword coverage. Improve two impact bullets to push this resume closer to final delivery.
              </p>
              <Link to="/builder" className="mt-4 inline-flex text-sm font-bold text-brand-700 hover:text-brand-800">
                Continue editing →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
