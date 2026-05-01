import { Plus, Trash2 } from 'lucide-react';

export default function SkillsForm({ resumeData, setResumeData }) {
  const updateSkill = (index, value) => {
    setResumeData((current) => ({
      ...current,
      skills: current.skills.map((skill, skillIndex) => (skillIndex === index ? value : skill)),
    }));
  };

  const addSkill = () => setResumeData((current) => ({ ...current, skills: [...current.skills, ''] }));
  const removeSkill = (index) => setResumeData((current) => ({ ...current, skills: current.skills.filter((_, skillIndex) => skillIndex !== index) }));

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        {resumeData.skills.map((skill, index) => (
          <div key={index} className="flex gap-2">
            <input value={skill} onChange={(event) => updateSkill(index, event.target.value)} placeholder="React" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-ink outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100" />
            <button type="button" onClick={() => removeSkill(index)} className="rounded-2xl px-3 text-slate-400 hover:bg-red-50 hover:text-red-600" aria-label="Remove skill">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      <button type="button" onClick={addSkill} className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-brand-300 bg-brand-50 px-4 py-4 text-sm font-black text-brand-700 transition hover:bg-brand-100">
        <Plus size={18} /> Add skill
      </button>
    </div>
  );
}
