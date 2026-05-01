import FormField from './FormField.jsx';

export default function PersonalInfoForm({ resumeData, setResumeData }) {
  const personal = resumeData.personal;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setResumeData((current) => ({
      ...current,
      personal: {
        ...current.personal,
        [name]: value,
      },
    }));
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <FormField label="Full name" name="fullName" value={personal.fullName} onChange={handleChange} placeholder="Your full name" />
      <FormField label="Professional title" name="title" value={personal.title} onChange={handleChange} placeholder="Frontend Developer" />
      <FormField label="Email" name="email" value={personal.email} onChange={handleChange} placeholder="name@email.com" type="email" />
      <FormField label="Phone" name="phone" value={personal.phone} onChange={handleChange} placeholder="+20..." />
      <FormField label="Location" name="location" value={personal.location} onChange={handleChange} placeholder="City, Country" />
      <FormField label="Website" name="website" value={personal.website} onChange={handleChange} placeholder="portfolio.com" />
      <div className="sm:col-span-2">
        <FormField label="LinkedIn" name="linkedin" value={personal.linkedin} onChange={handleChange} placeholder="linkedin.com/in/username" />
      </div>
    </div>
  );
}
