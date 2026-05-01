import { Link } from 'react-router-dom';

const variants = {
  primary: 'bg-ink text-white shadow-soft hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-brand-500 dark:text-slate-950 dark:hover:bg-brand-400',
  secondary: 'bg-white text-ink ring-1 ring-slate-200 hover:-translate-y-0.5 hover:ring-slate-300 dark:bg-slate-900 dark:text-white dark:ring-slate-700 dark:hover:ring-brand-500',
  ghost: 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800',
  darkGhost: 'text-white hover:bg-white/10',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-3 text-sm',
  lg: 'px-6 py-3.5 text-base',
};

export default function Button({ children, to, href, variant = 'primary', size = 'md', className = '', ...props }) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950 ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
