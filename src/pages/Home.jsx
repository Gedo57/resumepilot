import CTASection from '../components/home/CTASection.jsx';
import FeaturesSection from '../components/home/FeaturesSection.jsx';
import HeroSection from '../components/home/HeroSection.jsx';
import HowItWorksSection from '../components/home/HowItWorksSection.jsx';
import ResumePreviewSection from '../components/home/ResumePreviewSection.jsx';
import StatsSection from '../components/home/StatsSection.jsx';
import TemplatesSection from '../components/home/TemplatesSection.jsx';
import TestimonialsSection from '../components/home/TestimonialsSection.jsx';

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <HowItWorksSection />
      <ResumePreviewSection />
      <TemplatesSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
