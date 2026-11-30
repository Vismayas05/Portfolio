import React, { useState, useEffect, useCallback, memo } from 'react';
import UnifiedArchitecturalWorld from './components/canvas/UnifiedArchitecturalWorld';
import Navbar from './components/ui/Navbar';
import CinematicIntroOverlay from './components/ui/CinematicIntroOverlay';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import SkillsSection from './components/sections/SkillsSection';
import ProjectsSection from './components/sections/ProjectsSection';
import ExperienceSection from './components/sections/ExperienceSection';
import ContactSection from './components/sections/ContactSection';

// Memoize foreground sections to prevent redundant re-renders on scroll progress ticks
const MemoNavbar = memo(Navbar);
const MemoHeroSection = memo(HeroSection);
const MemoAboutSection = memo(AboutSection);
const MemoSkillsSection = memo(SkillsSection);
const MemoProjectsSection = memo(ProjectsSection);
const MemoExperienceSection = memo(ExperienceSection);
const MemoContactSection = memo(ContactSection);

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [introActive, setIntroActive] = useState(true);
  const [introProgress, setIntroProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
          if (totalScroll > 0) {
            const currentProgress = window.scrollY / totalScroll;
            setScrollProgress(Math.min(1, Math.max(0, currentProgress)));
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleEnterTunnel = useCallback(() => {
    const aboutEl = document.getElementById('about');
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroActive(false);
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-graphite-void text-softwhite selection:bg-gold/30 selection:text-softwhite-pure overflow-x-hidden">
      {/* 1. Master Unified 3D Architectural World (Always mounted, 100% visible from t = 0) */}
      <UnifiedArchitecturalWorld
        isIntro={introActive}
        introProgress={introProgress}
        scrollProgress={scrollProgress}
      />

      {/* 2. Opening Cinematic Film Sequence Overlay (Scenes A -> B -> C -> D) */}
      {introActive && (
        <CinematicIntroOverlay
          onIntroComplete={handleIntroComplete}
          onProgressUpdate={setIntroProgress}
        />
      )}

      {/* 3. Subtle Atmospheric Vignette */}
      <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] rounded-full bg-gradient-to-br from-gold/5 via-silver/5 to-transparent blur-[160px] opacity-40" />
        <div className="absolute inset-0 architectural-grid opacity-20" />
        <div className="absolute inset-0 tunnel-vignette pointer-events-none" />
      </div>

      {/* 4. Top Fixed Minimalist Navigation */}
      <MemoNavbar />

      {/* 5. The 6 Destination Foreground Sections (Continuous Architectural Flow) */}
      <main className="relative z-10 w-full">
        {/* Destination 00: Hero (Entrance) */}
        <MemoHeroSection onEnterTunnel={handleEnterTunnel} />

        {/* Destination 01: About & Academic Profile */}
        <MemoAboutSection />

        {/* Destination 02: Technical Capabilities */}
        <MemoSkillsSection />

        {/* Destination 03: Architectural Showcase (Projects) */}
        <MemoProjectsSection />

        {/* Destination 04: Chronology & Leadership */}
        <MemoExperienceSection />

        {/* Destination 05: Contact & Gateway Terminus */}
        <MemoContactSection />
      </main>
    </div>
  );
}