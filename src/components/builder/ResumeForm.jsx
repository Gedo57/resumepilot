import EducationForm from './EducationForm.jsx';
import ExperienceForm from './ExperienceForm.jsx';
import PersonalInfoForm from './PersonalInfoForm.jsx';
import ProjectsForm from './ProjectsForm.jsx';
import SkillsForm from './SkillsForm.jsx';
import SummaryForm from './SummaryForm.jsx';
import TemplateSelector from './TemplateSelector.jsx';

const sectionMeta = {
  personal: {
    eyebrow: 'Profile',
    title: 'Personal information',
    description: 'Add the contact details shown at the top of your resume.',
  },
  summary: {
    eyebrow: 'Positioning',
    title: 'Professional summary',
    description: 'Write a concise career snapshot focused on your target role.',
  },
  experience: {
    eyebrow: 'Career history',
    title: 'Work experience',
    description: 'Add roles, companies, dates, and impact-oriented bullet points.',
  },
  education: {
    eyebrow: 'Academic background',
    title: 'Education',
    description: 'Add degrees, schools, dates, and locations.',
  },
  skills: {
    eyebrow: 'Keywords',
    title: 'Skills',
    description: 'Add technical, design, product, and workflow skills.',
  },
  projects: {
    eyebrow: 'Portfolio proof',
    title: 'Projects',
    description: 'Show relevant products, case studies, and technical builds.',
  },
  template: {
    eyebrow: 'Presentation',
    title: 'Template selector',
    description: 'Switch the visual tone of the live resume preview.',
  },
};

export default function ResumeForm({ resumeData, setResumeData, activeSection }) {
  const meta = sectionMeta[activeSection];

  const renderSection = () => {
    switch (activeSection) {
      case 'personal':
        return <PersonalInfoForm resumeData={resumeData} setResumeData={setResumeData} />;
      case 'summary':
        return <SummaryForm resumeData={resumeData} setResumeData={setResumeData} />;
      case 'experience':
        return <ExperienceForm resumeData={resumeData} setResumeData={setResumeData} />;
      case 'education':
        return <EducationForm resumeData={resumeData} setResumeData={setResumeData} />;
      case 'skills':
        return <SkillsForm resumeData={resumeData} setResumeData={setResumeData} />;
      case 'projects':
        return <ProjectsForm resumeData={resumeData} setResumeData={setResumeData} />;
      case 'template':
        return <TemplateSelector resumeData={resumeData} setResumeData={setResumeData} />;
      default:
        return null;
    }
  };

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-soft sm:p-6">
      <div className="mb-6 border-b border-slate-100 pb-5">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">{meta.eyebrow}</p>
        <h2 className="mt-2 text-2xl font-black text-ink">{meta.title}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">{meta.description}</p>
      </div>
      {renderSection()}
    </div>
  );
}
