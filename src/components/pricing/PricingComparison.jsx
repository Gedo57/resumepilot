import { Check, Minus } from 'lucide-react';
import { comparisonRows } from '../../data/pricingData.js';
import Card from '../ui/Card.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';

function CellValue({ value }) {
  if (value === true) {
    return <Check className="mx-auto text-brand-700" size={20} strokeWidth={3} />;
  }

  if (value === false) {
    return <Minus className="mx-auto text-slate-300" size={20} strokeWidth={3} />;
  }

  return <span className="font-bold text-slate-700">{value}</span>;
}

export default function PricingComparison() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Compare plans"
        title="Pick the plan that matches your job search stage."
        description="A clear comparison table helps users understand upgrades without forcing them to inspect every card manually."
      />

      <Card className="mt-12 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-[0.18em] text-slate-500">
              <tr>
                <th className="px-6 py-5 font-black">Feature</th>
                <th className="px-6 py-5 text-center font-black">Free</th>
                <th className="px-6 py-5 text-center font-black text-brand-800">Pro</th>
                <th className="px-6 py-5 text-center font-black">Career Plus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {comparisonRows.map((row) => (
                <tr key={row.feature} className="hover:bg-slate-50/80">
                  <td className="px-6 py-5 font-bold text-ink">{row.feature}</td>
                  <td className="px-6 py-5 text-center"><CellValue value={row.free} /></td>
                  <td className="px-6 py-5 text-center"><CellValue value={row.pro} /></td>
                  <td className="px-6 py-5 text-center"><CellValue value={row.career} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </section>
  );
}
