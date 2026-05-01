import BuilderSidebar from './BuilderSidebar.jsx';
import ExportActions from './ExportActions.jsx';
import ResumeForm from './ResumeForm.jsx';
import ResumePreview from './ResumePreview.jsx';

export default function BuilderLayout({ resumeData, setResumeData, activeSection, setActiveSection, onReset }) {
  return (
    <section className="bg-slate-50 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-brand-600">Live Resume Builder</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-ink sm:text-4xl">Create a polished resume in one workflow.</h1>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
              Fill your profile, manage dynamic sections, switch templates, export files, and keep progress saved locally in the browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onReset}
            className="rounded-full border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
          >
            Reset sample data
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)_minmax(380px,0.9fr)]">
          <div className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <BuilderSidebar activeSection={activeSection} onSectionChange={setActiveSection} />
            <ExportActions resumeData={resumeData} />
          </div>
          <ResumeForm resumeData={resumeData} setResumeData={setResumeData} activeSection={activeSection} />
          <ResumePreview resumeData={resumeData} />
        </div>
      </div>
    </section>
  );
}
