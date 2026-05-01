import { FilePlus2 } from 'lucide-react';
import Button from '../ui/Button.jsx';

export default function EmptyState() {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-sm">
        <FilePlus2 className="h-7 w-7" />
      </div>
      <h3 className="mt-4 text-xl font-black text-ink">No resumes yet</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
        Create your first resume to start tracking ATS score, template usage, and editing activity.
      </p>
      <div className="mt-5">
        <Button to="/builder">Create resume</Button>
      </div>
    </div>
  );
}
