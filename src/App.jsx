import React, { useState } from 'react';
import HeroCanvas from './components/canvas/HeroCanvas';
import Navbar from './components/ui/Navbar';
import HeroOverlay from './components/ui/HeroOverlay';
import OrbitalTelemetry from './components/ui/OrbitalTelemetry';

// Sections
import AboutSection from './components/sections/AboutSection';
import ProjectsSection from './components/sections/ProjectsSection';
import SkillsSection from './components/sections/SkillsSection';
import ExperienceSection from './components/sections/ExperienceSection';
import ContactSection from './components/sections/ContactSection';

export default function App() {
  const [isExploring, setIsExploring] = useState(false);

  const handleToggleExplore = () => {
    setIsExploring((prev) => !prev);
  };

  const handleHeroExplore = () => {
    // Smoothly scroll down to the About section while also allowing the user to experience the orbit
    const aboutElem = document.getElementById('about');
    if (aboutElem) {
      aboutElem.scrollIntoView({ behavior: 'smooth' });
    } else {
      setIsExploring(true);
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-espresso-abyss text-ivory overflow-x-hidden selection:bg-gold/30 selection:text-ivory-light">
      {/* 1. Global Cosmic Ambience and Radial Starlight */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full bg-gradient-to-br from-gold/10 via-bronze/5 to-transparent blur-[160px] opacity-70" />
        <div className="absolute top-2/3 right-10 w-[700px] h-[700px] rounded-full bg-espresso-light/20 blur-[180px] opacity-40" />
        <div className="absolute bottom-10 left-10 w-[600px] h-[600px] rounded-full bg-gold/5 blur-[160px] opacity-40" />
        <div className="absolute inset-0 celestial-grid opacity-25" />
        <div className="absolute inset-0 cosmic-vignette pointer-events-none" />
      </div>

      {/* 2. Fixed Editorial Navigation */}
      <Navbar
        isExploring={isExploring}
        onToggleExplore={handleToggleExplore}
      />

      {/* 3. Hero Section (Fully Preserved with 3D Celestial Core) */}
      <section id="hero" className="relative w-full min-h-screen">
        <HeroCanvas isExploring={isExploring} />
        <HeroOverlay
          isExploring={isExploring}
          onExplore={handleHeroExplore}
        />
      </section>

      {/* 4. Elegant About Section */}
      <AboutSection />

      {/* 5. Premium Interactive Projects Section */}
      <ProjectsSection />

      {/* 6. Interactive Technical Skills Constellation */}
      <SkillsSection />

      {/* 7. Experience, Leadership & Practicum */}
      <ExperienceSection />

      {/* 8. Contact & Memorable 3D Singularity Interaction */}
      <ContactSection />

      {/* 9. Interactive Celestial Telemetry Modal */}
      {isExploring && (
        <OrbitalTelemetry onClose={() => setIsExploring(false)} />
      )}
    </div>
  );
}
