import Card from './Card.jsx';

export default function TestimonialCard({ quote, name, role }) {
  return (
    <Card className="p-6">
      <p className="text-sm leading-7 text-slate-700">“{quote}”</p>
      <div className="mt-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-200 to-brand-500 font-black text-ink">
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-bold text-ink">{name}</p>
          <p className="text-sm text-slate-500">{role}</p>
        </div>
      </div>
    </Card>
  );
}
