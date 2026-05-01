import { Plus, Trash2 } from 'lucide-react';
import { emptyExperience } from '../../data/defaultResumeData.js';
import FormField from './FormField.jsx';

export default function ExperienceForm({ resumeData, setResumeData }) {
  const updateExperience = (id, field, value) => {
    setResumeData((current) => ({
      ...current,
      experience: current.experience.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    }));
  };

  const updateBullet = (id, index, value) => {
    setResumeData((current) => ({
      ...current,
      experience: current.experience.map((item) => {
        if (item.id !== id) return item;
        const bullets = [...item.bullets];
        bullets[index] = value;
        return { ...item, bullets };
      }),
    }));
  };

  const addBullet = (id) => {
    setResumeData((current) => ({
      ...current,
      experience: current.experience.map((item) => (item.id === id ? { ...item, bullets: [...item.bullets, ''] } : item)),
    }));
  };

  const removeBullet = (id, index) => {
    setResumeData((current) => ({
      ...current,
      experience: current.experience.map((item) => {
        if (item.id !== id) return item;
        return { ...item, bullets: item.bullets.filter((_, bulletIndex) => bulletIndex !== index) };
      }),
    }));
  };

  const addExperience = () => setResumeData((current) => ({ ...current, experience: [...current.experience, emptyExperience()] }));
  const removeExperience = (id) => setResumeData((current) => ({ ...current, experience: current.experience.filter((item) => item.id !== id) }));

  return (
    <div className="space-y-5">
      {resumeData.experience.map((item, itemIndex) => (
        <div key={item.id} className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="font-black text-ink">Experience #{itemIndex + 1}</h3>
            <button type="button" onClick={() => removeExperience(item.id)} className="rounded-full p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600" aria-label="Remove experience">
              <Trash2 size={18} />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Role" value={item.role} onChange={(event) => updateExperience(item.id, 'role', event.target.value)} placeholder="Frontend Developer" />
            <FormField label="Company" value={item.company} onChange={(event) => updateExperience(item.id, 'company', event.target.value)} placeholder="Company name" />
            <FormField label="Location" value={item.location} onChange={(event) => updateExperience(item.id, 'location', event.target.value)} placeholder="Remote / Cairo" />
            <FormField label="Start date" value={item.startDate} onChange={(event) => updateExperience(item.id, 'startDate', event.target.value)} placeholder="2024" />
            <FormField label="End date" value={item.endDate} onChange={(event) => updateExperience(item.id, 'endDate', event.target.value)} placeholder="Present" />
          </div>

          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-slate-700">Impact bullets</p>
              <button type="button" onClick={() => addBullet(item.id)} className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-2 text-xs font-bold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100">
                <Plus size={14} /> Add bullet
              </button>
            </div>
            {item.bullets.map((bullet, bulletIndex) => (
              <div key={`${item.id}-${bulletIndex}`} className="flex gap-2">
                <input value={bullet} onChange={(event) => updateBullet(item.id, bulletIndex, event.target.value)} placeholder="Describe measurable impact..." className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100" />
                <button type="button" onClick={() => removeBullet(item.id, bulletIndex)} className="rounded-2xl px-3 text-slate-400 hover:bg-red-50 hover:text-red-600" aria-label="Remove bullet">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}

      <button type="button" onClick={addExperience} className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-brand-300 bg-brand-50 px-4 py-4 text-sm font-black text-brand-700 transition hover:bg-brand-100">
        <Plus size={18} /> Add experience
      </button>
    </div>
  );
}
