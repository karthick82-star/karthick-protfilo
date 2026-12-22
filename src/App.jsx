import { useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CinematicIntro from './components/CinematicIntro';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import CertificatesSection from './components/CertificatesSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    setIntroDone(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleReplayIntro = useCallback(() => {
    setIntroDone(false);
    setShowIntro(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    if (!showIntro) {
      const id = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);
      return () => clearTimeout(id);
    }
  }, [showIntro]);

  return (
    <div className="relative min-h-screen bg-void text-ink">
      {/* Subtle film grain overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Desktop custom cursor */}
      <CustomCursor />

      {/* Fullscreen Cinematic Intro */}
      {showIntro && <CinematicIntro onComplete={handleIntroComplete} />}

      {/* Main Portfolio Experience */}
      <div
        className={`transition-opacity duration-700 ${
          showIntro ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden={showIntro}
      >
        <Navbar onReplayIntro={handleReplayIntro} />

        <main>
          <HeroSection introDone={introDone} />
          <AboutSection />
          <CertificatesSection />
          <ProjectsSection />
          <SkillsSection />
          <ExperienceSection />
          <ContactSection />
        </main>

        <Footer onReplayIntro={handleReplayIntro} />
      </div>
    </div>
  );
}
