import { Plus, Trash2 } from 'lucide-react';
import { emptyEducation } from '../../data/defaultResumeData.js';
import FormField from './FormField.jsx';

export default function EducationForm({ resumeData, setResumeData }) {
  const updateEducation = (id, field, value) => {
    setResumeData((current) => ({
      ...current,
      education: current.education.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    }));
  };

  const addEducation = () => setResumeData((current) => ({ ...current, education: [...current.education, emptyEducation()] }));
  const removeEducation = (id) => setResumeData((current) => ({ ...current, education: current.education.filter((item) => item.id !== id) }));

  return (
    <div className="space-y-5">
      {resumeData.education.map((item, index) => (
        <div key={item.id} className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="font-black text-ink">Education #{index + 1}</h3>
            <button type="button" onClick={() => removeEducation(item.id)} className="rounded-full p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600" aria-label="Remove education">
              <Trash2 size={18} />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Degree" value={item.degree} onChange={(event) => updateEducation(item.id, 'degree', event.target.value)} placeholder="BSc Information Technology" />
            <FormField label="School" value={item.school} onChange={(event) => updateEducation(item.id, 'school', event.target.value)} placeholder="University name" />
            <FormField label="Location" value={item.location} onChange={(event) => updateEducation(item.id, 'location', event.target.value)} placeholder="Country / city" />
            <FormField label="Start date" value={item.startDate} onChange={(event) => updateEducation(item.id, 'startDate', event.target.value)} placeholder="2022" />
            <FormField label="End date" value={item.endDate} onChange={(event) => updateEducation(item.id, 'endDate', event.target.value)} placeholder="Present" />
          </div>
        </div>
      ))}

      <button type="button" onClick={addEducation} className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-brand-300 bg-brand-50 px-4 py-4 text-sm font-black text-brand-700 transition hover:bg-brand-100">
        <Plus size={18} /> Add education
      </button>
    </div>
  );
}
