import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <img src="/logo.svg" alt="ResumePilot logo" className="h-10 w-10" />
            <span className="text-xl font-black text-ink dark:text-white">ResumePilot</span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-400">
            A polished SaaS frontend for building, improving, and organizing professional resumes.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-ink dark:text-white">Product</h4>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-600 dark:text-slate-400">
            <Link to="/#features" className="hover:text-ink dark:hover:text-white">Features</Link>
            <Link to="/templates" className="hover:text-ink dark:hover:text-white">Templates</Link>
            <Link to="/pricing" className="hover:text-ink dark:hover:text-white">Pricing</Link>
          </div>
        </div>
        <div>
          <h4 className="font-bold text-ink dark:text-white">Account</h4>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-600 dark:text-slate-400">
            <Link to="/login" className="hover:text-ink dark:hover:text-white">Login</Link>
            <Link to="/register" className="hover:text-ink dark:hover:text-white">Register</Link>
            <Link to="/dashboard" className="hover:text-ink dark:hover:text-white">Dashboard preview</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200 px-4 py-5 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-500">
        © {new Date().getFullYear()} ResumePilot. Portfolio SaaS frontend project.
      </div>
    </footer>
  );
}
