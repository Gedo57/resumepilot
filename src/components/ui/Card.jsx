export default function Card({ children, className = '' }) {
  return (
    <div className={`rounded-3xl border border-slate-200 bg-white/85 shadow-soft backdrop-blur transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900/85 ${className}`}>
      {children}
    </div>
  );
}
