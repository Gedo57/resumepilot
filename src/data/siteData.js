import { BadgeCheck, BrainCircuit, FileText, LayoutTemplate, ShieldCheck, Sparkles, Target, Wand2 } from 'lucide-react';

export const navLinks = [
  { label: 'Features', href: '/#features' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Templates', href: '/templates' },
  { label: 'Builder', href: '/builder' },
  { label: 'Pricing', href: '/pricing' },
];

export const stats = [
  { value: '48K+', label: 'resumes drafted' },
  { value: '92%', label: 'users improved clarity' },
  { value: '14', label: 'ATS-friendly templates' },
  { value: '6 min', label: 'average first draft' },
];

export const features = [
  {
    title: 'AI-guided resume writing',
    description: 'Turn rough experience into focused, recruiter-ready bullet points with stronger structure and wording.',
    icon: BrainCircuit,
  },
  {
    title: 'ATS-friendly templates',
    description: 'Use clean layouts designed for readability, simple parsing, and professional presentation.',
    icon: LayoutTemplate,
  },
  {
    title: 'Role-based optimization',
    description: 'Tune your resume around target roles, keywords, seniority level, and measurable impact.',
    icon: Target,
  },
  {
    title: 'Instant resume review',
    description: 'Spot weak summaries, vague bullets, missing keywords, and formatting issues before applying.',
    icon: BadgeCheck,
  },
  {
    title: 'Version management',
    description: 'Create different resume versions for different roles without rebuilding everything from scratch.',
    icon: FileText,
  },
  {
    title: 'Private by design',
    description: 'Keep your career documents organized in one secure workspace built around your data.',
    icon: ShieldCheck,
  },
];

export const steps = [
  {
    title: 'Add your experience',
    description: 'Enter your roles, projects, education, skills, and career target in a structured workflow.',
  },
  {
    title: 'Improve with AI prompts',
    description: 'Refine summaries and bullet points with practical, role-specific suggestions.',
  },
  {
    title: 'Export a polished resume',
    description: 'Choose a template, preview the final layout, then prepare it for applications.',
  },
];

export const templates = [
  { name: 'Modern Focus', tag: 'Tech roles', description: 'Clean sections, strong hierarchy, and optimized skills area.' },
  { name: 'Executive Clean', tag: 'Senior roles', description: 'Professional layout for leadership and management profiles.' },
  { name: 'Compact ATS', tag: 'Fast apply', description: 'Minimal format focused on parsing, clarity, and dense information.' },
];

export const testimonials = [
  {
    quote: 'ResumePilot helped me turn scattered project notes into a focused technical resume in one evening.',
    name: 'Maya R.',
    role: 'Frontend Developer',
  },
  {
    quote: 'The structure made it easier to create different versions for product, design, and technical roles.',
    name: 'Omar K.',
    role: 'Product Designer',
  },
  {
    quote: 'The review flow caught weak bullet points and missing keywords before I started sending applications.',
    name: 'Lena S.',
    role: 'Systems Analyst',
  },
];

export const heroBadges = [
  { label: 'AI writing assistant', icon: Sparkles },
  { label: 'ATS-ready layouts', icon: Wand2 },
];
