import Card from './Card.jsx';

export default function TemplateCard({ name, tag, description }) {
  return (
    <Card className="overflow-hidden">
      <div className="m-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="mb-4 h-3 w-24 rounded-full bg-slate-900" />
        <div className="space-y-2">
          <div className="h-2.5 rounded-full bg-slate-300" />
          <div className="h-2.5 w-3/4 rounded-full bg-slate-200" />
          <div className="h-2.5 w-5/6 rounded-full bg-slate-200" />
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          <div className="h-20 rounded-xl bg-white" />
          <div className="col-span-2 space-y-2 rounded-xl bg-white p-3">
            <div className="h-2 rounded bg-slate-200" />
            <div className="h-2 rounded bg-slate-100" />
            <div className="h-2 w-2/3 rounded bg-slate-100" />
          </div>
        </div>
      </div>
      <div className="px-6 pb-6">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">{tag}</span>
        <h3 className="mt-2 text-lg font-bold text-ink">{name}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      </div>
    </Card>
  );
}
