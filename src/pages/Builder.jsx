import BuilderLayout from '../components/builder/BuilderLayout.jsx';
import { defaultResumeData } from '../data/defaultResumeData.js';
import useLocalStorage from '../hooks/useLocalStorage.js';
import { useState } from 'react';

export default function Builder() {
  const [resumeData, setResumeData] = useLocalStorage('resumepilot-builder-data', defaultResumeData);
  const [activeSection, setActiveSection] = useState('personal');

  const handleReset = () => {
    setResumeData(defaultResumeData);
    setActiveSection('personal');
  };

  return (
    <BuilderLayout
      resumeData={resumeData}
      setResumeData={setResumeData}
      activeSection={activeSection}
      setActiveSection={setActiveSection}
      onReset={handleReset}
    />
  );
}
