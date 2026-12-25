import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InternshipSection } from './components/InternshipSection';
import { Navbar } from './components/Navbar';
import { ResearchSection } from './components/ResearchSection';
import { SkillsSection } from './components/SkillsSection';
import { WorkExperienceSection } from './components/WorkExperienceSection';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] dark:bg-[#0B1220] dark:text-slate-100 transition-colors duration-200">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <InternshipSection />
          <WorkExperienceSection />
          <EducationSection />
          <SkillsSection />
          <ResearchSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
