export default function Loader({ label = 'Loading ResumePilot...' }) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-slate-200 bg-white/90 px-8 py-7 text-center shadow-soft backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
        <div className="h-11 w-11 animate-spin rounded-full border-4 border-slate-200 border-t-brand-500 dark:border-slate-700 dark:border-t-brand-400" aria-hidden="true" />
        <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{label}</p>
      </div>
    </div>
  );
}
