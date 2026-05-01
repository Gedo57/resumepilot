const compactClass = 'text-[11px] leading-[1.45]';
const normalClass = 'text-xs leading-relaxed';

function Section({ title, children, compact }) {
  return (
    <section className="mt-5">
      <h3 className={`border-b border-slate-300 pb-1 font-black uppercase tracking-[0.18em] text-slate-900 ${compact ? 'text-[10px]' : 'text-[11px]'}`}>
        {title}
      </h3>
      <div className="mt-2">{children}</div>
    </section>
  );
}

function BulletList({ bullets }) {
  const filteredBullets = bullets.filter(Boolean);
  if (!filteredBullets.length) return null;

  return (
    <ul className="mt-1 list-disc space-y-1 pl-4 text-slate-700">
      {filteredBullets.map((bullet, index) => (
        <li key={index}>{bullet}</li>
      ))}
    </ul>
  );
}

export default function ResumePreview({ resumeData }) {
  const { personal, summary, experience, education, skills, projects, template } = resumeData;
  const isCompact = template === 'compact';
  const isExecutive = template === 'executive';

  return (
    <aside className="lg:sticky lg:top-28 lg:self-start">
      <div className="mb-3 flex items-center justify-between px-1">
        <h2 className="text-sm font-black uppercase tracking-[0.22em] text-slate-500">Live Preview</h2>
        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">Auto-saved</span>
      </div>

      <div className={`min-h-[720px] rounded-[1.5rem] bg-white p-7 shadow-soft ring-1 ring-slate-200 ${isCompact ? compactClass : normalClass}`}>
        <header className={`${isExecutive ? 'border-b-4 border-slate-900 pb-4 text-center' : 'border-b border-slate-300 pb-4'}`}>
          <h1 className={`${isCompact ? 'text-2xl' : 'text-3xl'} font-black tracking-tight text-slate-950`}>
            {personal.fullName || 'Your Name'}
          </h1>
          <p className="mt-1 font-bold text-brand-700">{personal.title || 'Professional Title'}</p>
          <div className={`mt-3 flex flex-wrap gap-x-3 gap-y-1 text-slate-600 ${isExecutive ? 'justify-center' : ''}`}>
            {[personal.email, personal.phone, personal.location, personal.website, personal.linkedin].filter(Boolean).map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </header>

        {summary && (
          <Section title="Summary" compact={isCompact}>
            <p className="text-slate-700">{summary}</p>
          </Section>
        )}

        {!!experience.length && (
          <Section title="Experience" compact={isCompact}>
            <div className="space-y-3">
              {experience.map((item) => (
                <article key={item.id}>
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                    <div>
                      <h4 className="font-black text-slate-950">{item.role || 'Role title'}</h4>
                      <p className="font-bold text-slate-700">{[item.company, item.location].filter(Boolean).join(' • ')}</p>
                    </div>
                    <p className="font-bold text-slate-500">{[item.startDate, item.endDate].filter(Boolean).join(' - ')}</p>
                  </div>
                  <BulletList bullets={item.bullets} />
                </article>
              ))}
            </div>
          </Section>
        )}

        {!!projects.length && (
          <Section title="Projects" compact={isCompact}>
            <div className="space-y-3">
              {projects.map((item) => (
                <article key={item.id}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-black text-slate-950">{item.name || 'Project name'}</h4>
                    {item.stack && <p className="font-bold text-brand-700">{item.stack}</p>}
                  </div>
                  {item.description && <p className="mt-1 text-slate-700">{item.description}</p>}
                </article>
              ))}
            </div>
          </Section>
        )}

        {!!education.length && (
          <Section title="Education" compact={isCompact}>
            <div className="space-y-2">
              {education.map((item) => (
                <article key={item.id} className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                  <div>
                    <h4 className="font-black text-slate-950">{item.degree || 'Degree'}</h4>
                    <p className="font-bold text-slate-700">{[item.school, item.location].filter(Boolean).join(' • ')}</p>
                  </div>
                  <p className="font-bold text-slate-500">{[item.startDate, item.endDate].filter(Boolean).join(' - ')}</p>
                </article>
              ))}
            </div>
          </Section>
        )}

        {!!skills.filter(Boolean).length && (
          <Section title="Skills" compact={isCompact}>
            <div className="flex flex-wrap gap-2">
              {skills.filter(Boolean).map((skill) => (
                <span key={skill} className="rounded-full bg-slate-100 px-3 py-1 font-bold text-slate-700">
                  {skill}
                </span>
              ))}
            </div>
          </Section>
        )}
      </div>
    </aside>
  );
}
