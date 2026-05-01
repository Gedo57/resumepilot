import FormField from './FormField.jsx';

export default function SummaryForm({ resumeData, setResumeData }) {
  return (
    <FormField
      label="Professional summary"
      name="summary"
      value={resumeData.summary}
      onChange={(event) => setResumeData((current) => ({ ...current, summary: event.target.value }))}
      placeholder="Write a focused 3-4 line summary..."
      textarea
    />
  );
}
