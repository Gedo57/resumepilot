import { Plus, Trash2 } from 'lucide-react';
import { emptyProject } from '../../data/defaultResumeData.js';
import FormField from './FormField.jsx';

export default function ProjectsForm({ resumeData, setResumeData }) {
  const updateProject = (id, field, value) => {
    setResumeData((current) => ({
      ...current,
      projects: current.projects.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    }));
  };

  const addProject = () => setResumeData((current) => ({ ...current, projects: [...current.projects, emptyProject()] }));
  const removeProject = (id) => setResumeData((current) => ({ ...current, projects: current.projects.filter((item) => item.id !== id) }));

  return (
    <div className="space-y-5">
      {resumeData.projects.map((item, index) => (
        <div key={item.id} className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="font-black text-ink">Project #{index + 1}</h3>
            <button type="button" onClick={() => removeProject(item.id)} className="rounded-full p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600" aria-label="Remove project">
              <Trash2 size={18} />
            </button>
          </div>

          <div className="grid gap-4">
            <FormField label="Project name" value={item.name} onChange={(event) => updateProject(item.id, 'name', event.target.value)} placeholder="Project name" />
            <FormField label="Description" value={item.description} onChange={(event) => updateProject(item.id, 'description', event.target.value)} placeholder="What did you build and why?" textarea />
            <FormField label="Stack" value={item.stack} onChange={(event) => updateProject(item.id, 'stack', event.target.value)} placeholder="React, Tailwind CSS" />
          </div>
        </div>
      ))}

      <button type="button" onClick={addProject} className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-brand-300 bg-brand-50 px-4 py-4 text-sm font-black text-brand-700 transition hover:bg-brand-100">
        <Plus size={18} /> Add project
      </button>
    </div>
  );
}
