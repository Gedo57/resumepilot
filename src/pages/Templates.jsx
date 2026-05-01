import { useMemo, useState } from 'react';
import { ArrowRight, LayoutTemplate, Search, SlidersHorizontal } from 'lucide-react';
import TemplateFilters from '../components/templates/TemplateFilters.jsx';
import TemplateGrid from '../components/templates/TemplateGrid.jsx';
import TemplateModal from '../components/templates/TemplateModal.jsx';
import Button from '../components/ui/Button.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import { resumeTemplates, templateCategories } from '../data/templatesData.js';

export default function Templates() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const filteredTemplates = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return resumeTemplates.filter((template) => {
      const matchesCategory = activeCategory === 'All' || template.category === activeCategory;
      const matchesSearch =
        !normalizedQuery ||
        template.name.toLowerCase().includes(normalizedQuery) ||
        template.tag.toLowerCase().includes(normalizedQuery) ||
        template.description.toLowerCase().includes(normalizedQuery) ||
        template.bestFor.some((role) => role.toLowerCase().includes(normalizedQuery));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <main className="overflow-hidden bg-slate-50">
      <section className="relative border-b border-slate-200 bg-white px-6 py-20 lg:px-8">
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-brand-50 to-transparent" />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.85fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-bold text-brand-700 ring-1 ring-brand-100">
                <LayoutTemplate className="h-4 w-4" />
                Resume template gallery
              </div>
              <h1 className="mt-6 max-w-3xl text-4xl font-black tracking-tight text-ink sm:text-5xl lg:text-6xl">
                Choose a resume layout built for real applications.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                Browse ATS-friendly, modern, classic, creative, and minimal templates. Preview the structure, check the fit, then open it directly in the builder.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button to="/builder" size="lg">
                  Start building
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button to="/pricing" variant="secondary" size="lg">
                  Compare plans
                </Button>
              </div>
            </div>

            <div className="rounded-[2rem] bg-ink p-5 shadow-soft">
              <div className="rounded-[1.5rem] bg-white p-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                  <div>
                    <div className="h-4 w-36 rounded-full bg-ink" />
                    <div className="mt-3 h-2 w-28 rounded-full bg-slate-200" />
                  </div>
                  <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-700">ATS 98%</div>
                </div>
                <div className="mt-6 grid grid-cols-5 gap-5">
                  <div className="col-span-2 space-y-4">
                    <div className="h-28 rounded-2xl bg-slate-100" />
                    <div className="space-y-2">
                      <div className="h-2 rounded bg-slate-300" />
                      <div className="h-2 w-4/5 rounded bg-slate-200" />
                      <div className="h-2 w-2/3 rounded bg-slate-200" />
                    </div>
                  </div>
                  <div className="col-span-3 space-y-5">
                    {[1, 2, 3].map((item) => (
                      <div key={item}>
                        <div className="h-3 w-28 rounded-full bg-slate-700" />
                        <div className="mt-3 space-y-2">
                          <div className="h-2 rounded bg-slate-200" />
                          <div className="h-2 w-5/6 rounded bg-slate-200" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Template library"
            title="Filter, preview, and use a resume template."
            description="Each layout is structured around clear hierarchy, recruiter readability, and practical application workflows."
          />

          <div className="mt-10 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm">
            <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search by role, style, or template name..."
                  className="w-full rounded-full border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-sm font-semibold text-ink outline-none transition placeholder:text-slate-400 focus:border-brand-300 focus:bg-white focus:ring-4 focus:ring-brand-100"
                />
              </div>
              <div className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 px-4 py-3 text-sm font-bold text-slate-600">
                <SlidersHorizontal className="h-4 w-4" />
                {filteredTemplates.length} templates
              </div>
            </div>

            <div className="mt-6">
              <TemplateFilters categories={templateCategories} activeCategory={activeCategory} onChange={setActiveCategory} />
            </div>
          </div>

          <div className="mt-10">
            <TemplateGrid templates={filteredTemplates} onPreview={setSelectedTemplate} />
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-ink px-8 py-12 text-white shadow-soft lg:px-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-brand-200">Ready to customize</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Open the builder and turn a template into a finished resume.</h2>
              <p className="mt-4 max-w-2xl leading-7 text-slate-300">
                Use a template as a starting point, edit your sections, and keep your resume version saved locally while you refine it.
              </p>
            </div>
            <Button to="/builder" variant="secondary" size="lg">
              Open builder
            </Button>
          </div>
        </div>
      </section>

      <TemplateModal template={selectedTemplate} onClose={() => setSelectedTemplate(null)} />
    </main>
  );
}
