import React, { useState, useEffect } from 'react';
import UnifiedCanvas from './components/canvas/UnifiedCanvas';
import Navbar from './components/ui/Navbar';
import HomeSection from './components/sections/HomeSection';
import AboutSection from './components/sections/AboutSection';
import ProjectsSection from './components/sections/ProjectsSection';
import BeyondCodeSection from './components/sections/BeyondCodeSection';
import ContactSection from './components/sections/ContactSection';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentProgress = window.scrollY / totalScroll;
        setScrollProgress(Math.min(1, Math.max(0, currentProgress)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initialize on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleExplore = () => {
    const aboutEl = document.getElementById('about');
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-espresso-abyss text-ivory selection:bg-gold/30 selection:text-ivory-light">
      {/* 1. Subtle global cosmic vignette */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-gold/10 via-bronze/5 to-transparent blur-[160px] opacity-60" />
        <div className="absolute inset-0 celestial-grid opacity-20" />
        <div className="absolute inset-0 cosmic-vignette pointer-events-none" />
      </div>

      {/* 2. Top Fixed Minimalist Navigation */}
      <Navbar />

      {/* 3. The One Coherent 3D Cosmic Environment */}
      <UnifiedCanvas scrollProgress={scrollProgress} />

      {/* 4. The 5 Clean Foreground Sections */}
      <main className="relative z-10 w-full">
        {/* Section 01: Home */}
        <HomeSection onExplore={handleExplore} />

        {/* Section 02: About */}
        <AboutSection />

        {/* Section 03: Projects */}
        <ProjectsSection />

        {/* Section 04: Beyond Code */}
        <BeyondCodeSection />

        {/* Section 05: Contact */}
        <ContactSection />
      </main>
    </div>
  );
}
