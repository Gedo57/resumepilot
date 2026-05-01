import TemplatePreviewCard from './TemplatePreviewCard.jsx';

export default function TemplateGrid({ templates, onPreview }) {
  if (!templates.length) {
    return (
      <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white p-10 text-center">
        <h3 className="text-lg font-black text-ink">No templates found</h3>
        <p className="mt-2 text-sm text-slate-600">Try another category to browse available resume layouts.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {templates.map((template) => (
        <TemplatePreviewCard key={template.id} template={template} onPreview={onPreview} />
      ))}
    </div>
  );
}
