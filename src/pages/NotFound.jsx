import { Compass, Home, LayoutDashboard } from 'lucide-react';
import Button from '../components/ui/Button.jsx';

export default function NotFound() {
  return (
    <section className="relative overflow-hidden px-4 py-24 text-center sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-hero-grid bg-[size:28px_28px] opacity-60 dark:opacity-20" />
      <div className="absolute left-1/2 top-16 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-300/30 blur-3xl dark:bg-brand-500/10" />

      <div className="mx-auto max-w-3xl rounded-[2rem] border border-slate-200 bg-white/90 px-6 py-12 shadow-soft backdrop-blur dark:border-slate-800 dark:bg-slate-900/85 sm:px-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
          <Compass size={30} aria-hidden="true" />
        </div>
        <p className="mt-8 text-sm font-black uppercase tracking-[0.24em] text-brand-700 dark:text-brand-300">404</p>
        <h1 className="mt-4 text-4xl font-black text-ink dark:text-white sm:text-5xl">Page not found</h1>
        <p className="mx-auto mt-4 max-w-xl text-slate-600 dark:text-slate-400">
          This route is not available in the current ResumePilot build. Use the main product paths below to continue browsing the project.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button to="/">
            <Home size={18} aria-hidden="true" />
            Back to home
          </Button>
          <Button to="/dashboard" variant="secondary">
            <LayoutDashboard size={18} aria-hidden="true" />
            Open dashboard
          </Button>
        </div>
      </div>
    </section>
  );
}
