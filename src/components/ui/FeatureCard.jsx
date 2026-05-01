import Card from './Card.jsx';

export default function FeatureCard({ icon: Icon, title, description }) {
  return (
    <Card className="p-6 transition duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-glow">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-brand-200">
        <Icon size={22} />
      </div>
      <h3 className="text-lg font-bold text-ink">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
    </Card>
  );
}
