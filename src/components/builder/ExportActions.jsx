import { Download } from 'lucide-react';
import { exportResume } from '../../utils/exportResume.js';

const formats = [
  { id: 'pdf', label: 'PDF' },
  { id: 'docx', label: 'DOCX' },
  { id: 'doc', label: 'DOC' },
];

export default function ExportActions({ resumeData }) {
  return (
    <div className="rounded-[1.5rem] border border-brand-100 bg-brand-50 p-4">
      <div className="flex items-start gap-3">
        <div className="rounded-2xl bg-white p-2 text-brand-700 shadow-sm">
          <Download size={18} />
        </div>
        <div>
          <h3 className="text-sm font-black text-ink">Export resume</h3>
          <p className="mt-1 text-xs leading-5 text-slate-600">Download the current resume data as PDF, DOCX, or DOC.</p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {formats.map((format) => (
          <button
            key={format.id}
            type="button"
            onClick={() => exportResume(resumeData, format.id)}
            className="rounded-2xl bg-white px-3 py-2 text-xs font-black text-brand-700 shadow-sm ring-1 ring-brand-100 transition hover:-translate-y-0.5 hover:bg-brand-600 hover:text-white"
          >
            {format.label}
          </button>
        ))}
      </div>
    </div>
  );
}
