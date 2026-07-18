import MatrixRain from './components/MatrixRain';
import FloatingCode from './components/FloatingCode';
import ScanLine from './components/ScanLine';
import Navigation from './components/Navigation';
import HeroSection from './sections/HeroSection';
import SkillsSection from './sections/SkillsSection';
import ExperienceSection from './sections/ExperienceSection';
import CertificationsSection from './sections/CertificationsSection';
import EducationSection from './sections/EducationSection';
import ArticlesSection from './sections/ArticlesSection';
import ContactSection from './sections/ContactSection';
import FooterSection from './sections/FooterSection';
import { usePortfolioData } from './context/PortfolioDataContext';
import './App.css';

const SECTION_COMPONENTS: Record<string, React.ReactNode> = {
  hero: <HeroSection />,
  skills: <div id="skills"><SkillsSection /></div>,
  experience: <div id="experience"><ExperienceSection /></div>,
  certifications: <div id="certifications"><CertificationsSection /></div>,
  education: <div id="education"><EducationSection /></div>,
  articles: <div id="articles"><ArticlesSection /></div>,
  contact: <div id="contact"><ContactSection /></div>,
  footer: <FooterSection />,
};

function PortfolioPage() {
  const { data } = usePortfolioData();

  const orderedSections = [...data.layout.sections]
    .sort((a, b) => a.order - b.order)
    .filter(s => s.visible);

  return (
    <div className="min-h-screen bg-[#0d0208] text-[#00ff41] relative overflow-x-hidden">
      {/* Background Effects */}
      <MatrixRain />
      <FloatingCode />
      <ScanLine />

      {/* Scanlines Overlay */}
      <div className="scanlines"></div>

      {/* CRT Flicker Effect */}
      <div className="crt-flicker fixed inset-0 pointer-events-none z-[999]"></div>

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="relative z-10">
        {orderedSections.map(section => (
          <div key={section.id}>
            {SECTION_COMPONENTS[section.id]}
          </div>
        ))}
      </main>

      {/* Grid Background Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[1] grid-bg opacity-30"></div>
    </div>
  );
}

export default PortfolioPage;
