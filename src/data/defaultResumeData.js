export const defaultResumeData = {
  template: 'modern',
  personal: {
    fullName: 'Ahmed Mostafa',
    title: 'Frontend Developer',
    email: 'ahmed@example.com',
    phone: '+20 100 000 0000',
    location: 'Cairo, Egypt',
    website: 'portfolio.com',
    linkedin: 'linkedin.com/in/ahmed',
  },
  summary:
    'Frontend developer focused on building responsive, accessible, and conversion-oriented web interfaces using React, Tailwind CSS, and clean component architecture.',
  experience: [
    {
      id: 'exp-1',
      role: 'Frontend Developer',
      company: 'Freelance',
      location: 'Remote',
      startDate: '2024',
      endDate: 'Present',
      bullets: [
        'Built responsive React interfaces with reusable components and structured Tailwind CSS styling.',
        'Improved user flows across dashboards, landing pages, and e-commerce screens.',
      ],
    },
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'BSc Information Technology',
      school: 'Arab Open University',
      location: 'Egypt',
      startDate: 'In Progress',
      endDate: '',
    },
  ],
  skills: ['React', 'Tailwind CSS', 'JavaScript', 'UI/UX', 'Responsive Design', 'Git'],
  projects: [
    {
      id: 'proj-1',
      name: 'ResumePilot',
      description:
        'Designed and built a SaaS resume builder interface with live preview, local persistence, and dynamic resume sections.',
      stack: 'React, Tailwind CSS, LocalStorage',
    },
  ],
};

export const templateOptions = [
  {
    id: 'modern',
    name: 'Modern Focus',
    description: 'Strong header, clean sections, and clear spacing for tech and product roles.',
  },
  {
    id: 'compact',
    name: 'Compact ATS',
    description: 'Dense single-column layout optimized for direct readability and ATS parsing.',
  },
  {
    id: 'executive',
    name: 'Executive Clean',
    description: 'More formal hierarchy for senior, business, and management profiles.',
  },
];

export const emptyExperience = () => ({
  id: crypto.randomUUID(),
  role: '',
  company: '',
  location: '',
  startDate: '',
  endDate: '',
  bullets: [''],
});

export const emptyEducation = () => ({
  id: crypto.randomUUID(),
  degree: '',
  school: '',
  location: '',
  startDate: '',
  endDate: '',
});

export const emptyProject = () => ({
  id: crypto.randomUUID(),
  name: '',
  description: '',
  stack: '',
});
