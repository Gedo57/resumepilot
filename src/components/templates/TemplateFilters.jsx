export default function TemplateFilters({ categories, activeCategory, onChange }) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {categories.map((category) => {
        const isActive = activeCategory === category;

        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
              isActive
                ? 'bg-ink text-white shadow-soft'
                : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:-translate-y-0.5 hover:text-ink hover:ring-slate-300'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
