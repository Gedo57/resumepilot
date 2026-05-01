export default function SocialAuthButtons() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <button
        type="button"
        className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-soft"
      >
        Continue with Google
      </button>
      <button
        type="button"
        className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-soft"
      >
        Continue with LinkedIn
      </button>
    </div>
  );
}
