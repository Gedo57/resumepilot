import { BriefcaseBusiness, FileText, GraduationCap, LayoutTemplate, Lightbulb, Sparkles, UserRound } from 'lucide-react';

const sections = [
  { id: 'personal', label: 'Personal Info', icon: UserRound },
  { id: 'summary', label: 'Summary', icon: FileText },
  { id: 'experience', label: 'Experience', icon: BriefcaseBusiness },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'skills', label: 'Skills', icon: Sparkles },
  { id: 'projects', label: 'Projects', icon: Lightbulb },
  { id: 'template', label: 'Template', icon: LayoutTemplate },
];

export default function BuilderSidebar({ activeSection, onSectionChange }) {
  return (
    <aside className="rounded-[2rem] border border-slate-200 bg-white p-3 shadow-soft lg:sticky lg:top-28 lg:self-start">
      <div className="px-3 py-4">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">Builder</p>
        <h2 className="mt-2 text-xl font-black text-ink">Resume sections</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">Edit each section and watch the resume preview update instantly.</p>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
        {sections.map((section) => {
          const Icon = section.icon;
          const isActive = activeSection === section.id;

          return (
            <button
              key={section.id}
              onClick={() => onSectionChange(section.id)}
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold transition ${
                isActive ? 'bg-ink text-white shadow-soft' : 'text-slate-600 hover:bg-slate-100 hover:text-ink'
              }`}
              type="button"
            >
              <Icon size={18} />
              {section.label}
            </button>
          );
        })}
      </div>
    </aside>
  );
}
