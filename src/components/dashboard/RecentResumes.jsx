import { recentResumes } from '../../data/dashboardData.js';
import ResumeCard from './ResumeCard.jsx';
import EmptyState from './EmptyState.jsx';

export default function RecentResumes() {
  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white/70 p-5 shadow-soft backdrop-blur sm:p-6">
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-600">Resume library</p>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-ink">Recent resumes</h2>
        </div>
        <p className="text-sm font-semibold text-slate-500">{recentResumes.length} active documents</p>
      </div>

      {recentResumes.length > 0 ? (
        <div className="grid gap-4">
          {recentResumes.map((resume) => (
            <ResumeCard key={resume.id} resume={resume} />
          ))}
        </div>
      ) : (
        <EmptyState />
      )}
    </section>
  );
}
