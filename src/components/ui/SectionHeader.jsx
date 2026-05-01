export default function SectionHeader({ eyebrow, title, description, align = 'center', tone = 'default' }) {
  const alignment = align === 'left' ? 'items-start text-left' : 'items-center text-center mx-auto';
  const isLight = tone === 'light';

  return (
    <div className={`flex max-w-3xl flex-col ${alignment}`}>
      {eyebrow && (
        <p className={`mb-3 text-sm font-bold uppercase tracking-[0.24em] ${isLight ? 'text-brand-200' : 'text-brand-700'}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl ${isLight ? 'text-white' : 'text-ink'}`}>{title}</h2>
      {description && <p className={`mt-4 text-base leading-7 sm:text-lg ${isLight ? 'text-slate-300' : 'text-slate-600'}`}>{description}</p>}
    </div>
  );
}
