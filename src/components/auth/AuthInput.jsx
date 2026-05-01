export default function AuthInput({ label, id, error, hint, className = '', ...props }) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-bold text-slate-800 dark:text-slate-100">
        {label}
      </label>
      <input
        id={id}
        className={`w-full rounded-2xl border bg-white px-4 py-3 dark:bg-slate-950 text-sm font-medium text-ink outline-none dark:text-slate-100 transition placeholder:text-slate-400 dark:placeholder:text-slate-500 dark:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100 dark:focus:ring-brand-400/20 ${
          error ? 'border-rose-300 ring-4 ring-rose-50 dark:border-rose-400/60 dark:ring-rose-400/10' : 'border-slate-200 dark:border-slate-700'
        } ${className}`}
        {...props}
      />
      {error ? <p className="text-sm font-semibold text-rose-600 dark:text-rose-300">{error}</p> : hint ? <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{hint}</p> : null}
    </div>
  );
}
