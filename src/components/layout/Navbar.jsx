import { LogOut, Menu, UserCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { navLinks } from '../../data/siteData.js';
import Button from '../ui/Button.jsx';
import ThemeToggle from '../ui/ThemeToggle.jsx';

const DEMO_USER_STORAGE_KEY = 'resumepilot-demo-user';

function readDemoUser() {
  try {
    const storedUser = window.localStorage.getItem(DEMO_USER_STORAGE_KEY);
    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    return null;
  }
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setCurrentUser(readDemoUser());
  }, [location.pathname]);

  useEffect(() => {
    function handleStorageChange(event) {
      if (!event.key || event.key === DEMO_USER_STORAGE_KEY) {
        setCurrentUser(readDemoUser());
      }
    }

    function handleDemoLoginChange() {
      setCurrentUser(readDemoUser());
    }

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('resumepilot-demo-auth-change', handleDemoLoginChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('resumepilot-demo-auth-change', handleDemoLoginChange);
    };
  }, []);

  function handleSignOut() {
    window.localStorage.removeItem(DEMO_USER_STORAGE_KEY);
    window.dispatchEvent(new Event('resumepilot-demo-auth-change'));
    setCurrentUser(null);
    setIsOpen(false);
    navigate('/');
  }

  const navLinkClasses = ({ isActive }) =>
    `text-sm font-semibold transition hover:text-ink dark:hover:text-white ${
      isActive ? 'text-ink dark:text-white' : 'text-slate-600 dark:text-slate-300'
    }`;

  const mobileLinkClasses = ({ isActive }) =>
    `rounded-2xl px-4 py-3 text-sm font-semibold transition hover:bg-slate-100 dark:hover:bg-slate-800 ${
      isActive ? 'text-ink dark:text-white' : 'text-slate-700 dark:text-slate-300'
    }`;

  const displayName = currentUser?.name || 'Admin';

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <img src="/logo.svg" alt="ResumePilot logo" className="h-10 w-10" />
          <span className="text-xl font-black tracking-tight text-ink dark:text-white">ResumePilot</span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.label} to={link.href} className={navLinkClasses}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle compact />

          {currentUser ? (
            <div className="flex items-center gap-2">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-black text-ink shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-800 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:border-brand-400/50 dark:hover:bg-brand-400/10 dark:hover:text-brand-100"
                aria-label="Open dashboard"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-xs font-black text-brand-300 dark:bg-brand-400 dark:text-slate-950">
                  {displayName.charAt(0).toUpperCase()}
                </span>
                <span>{displayName}</span>
                <UserCircle size={17} aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-black text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-rose-400/40 dark:hover:bg-rose-400/10 dark:hover:text-rose-200"
                aria-label="Sign out"
              >
                <LogOut size={16} aria-hidden="true" />
                Sign out
              </button>
            </div>
          ) : (
            <>
              <Button to="/login" variant="ghost" size="sm">
                Log in
              </Button>
              <Button to="/register" size="sm">
                Start free
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className="rounded-xl p-2 text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-5 dark:border-slate-800 dark:bg-slate-950 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-3">
            {navLinks.map((link) => (
              <NavLink key={link.label} to={link.href} onClick={() => setIsOpen(false)} className={mobileLinkClasses}>
                {link.label}
              </NavLink>
            ))}

            <div className="mt-2 grid grid-cols-2 gap-3">
              <ThemeToggle />

              {currentUser ? (
                <>
                  <Link
                    to="/dashboard"
                    onClick={() => setIsOpen(false)}
                    className="col-span-2 inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-brand-50 px-4 py-3 text-sm font-black text-ink transition hover:border-brand-300 dark:border-slate-700 dark:bg-brand-400/10 dark:text-white"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-xs font-black text-brand-300 dark:bg-brand-400 dark:text-slate-950">
                      {displayName.charAt(0).toUpperCase()}
                    </span>
                    {displayName} Dashboard
                  </Link>

                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="col-span-2 inline-flex items-center justify-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-black text-rose-700 transition hover:border-rose-300 hover:bg-rose-100 dark:border-rose-400/30 dark:bg-rose-400/10 dark:text-rose-200 dark:hover:bg-rose-400/20"
                  >
                    <LogOut size={17} aria-hidden="true" />
                    Sign out
                  </button>
                </>
              ) : (
                <>
                  <Button to="/login" variant="secondary" size="sm" onClick={() => setIsOpen(false)}>
                    Log in
                  </Button>
                  <Button to="/register" size="sm" className="col-span-2" onClick={() => setIsOpen(false)}>
                    Start free
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
