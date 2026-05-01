import { templates } from '../../data/siteData.js';
import SectionHeader from '../ui/SectionHeader.jsx';
import TemplateCard from '../ui/TemplateCard.jsx';

export default function TemplatesSection() {
  return (
    <section id="templates" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Templates"
          title="Professional layouts for different career targets."
          description="The template gallery gives the project a more complete SaaS feel and prepares the structure for future filtering and preview modals."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {templates.map((template) => (
            <TemplateCard key={template.name} {...template} />
          ))}
        </div>
      </div>
    </section>
  );
}
