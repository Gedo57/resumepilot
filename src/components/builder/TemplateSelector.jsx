import { CheckCircle2 } from 'lucide-react';
import { templateOptions } from '../../data/defaultResumeData.js';

export default function TemplateSelector({ resumeData, setResumeData }) {
  return (
    <div className="grid gap-4">
      {templateOptions.map((template) => {
        const isSelected = resumeData.template === template.id;

        return (
          <button
            key={template.id}
            type="button"
            onClick={() => setResumeData((current) => ({ ...current, template: template.id }))}
            className={`rounded-[1.5rem] border p-5 text-left transition ${
              isSelected ? 'border-brand-400 bg-brand-50 ring-4 ring-brand-100' : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base font-black text-ink">{template.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{template.description}</p>
              </div>
              {isSelected && <CheckCircle2 className="text-brand-600" size={22} />}
            </div>
          </button>
        );
      })}
    </div>
  );
}
