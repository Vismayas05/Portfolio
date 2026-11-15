import React, { useState } from 'react';
import HeroCanvas from './components/canvas/HeroCanvas';
import Navbar from './components/ui/Navbar';
import HeroOverlay from './components/ui/HeroOverlay';
import OrbitalTelemetry from './components/ui/OrbitalTelemetry';

export default function App() {
  const [isExploring, setIsExploring] = useState(false);

  const handleToggleExplore = () => {
    setIsExploring((prev) => !prev);
  };

  return (
    <main className="relative w-screen min-h-screen bg-espresso-abyss text-ivory overflow-hidden select-none">
      {/* 1. Subtle warm cosmic background gradient & radial illumination */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] rounded-full bg-gradient-to-br from-gold/10 via-bronze/5 to-transparent blur-[140px] opacity-70" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-espresso-light/20 blur-[160px] opacity-50" />
        <div className="absolute inset-0 celestial-grid opacity-30" />
        <div className="absolute inset-0 cosmic-vignette pointer-events-none" />
      </div>

      {/* 2. Top Navigation */}
      <Navbar
        isExploring={isExploring}
        onToggleExplore={handleToggleExplore}
      />

      {/* 3. Three.js / React Three Fiber Celestial 3D Universe */}
      <HeroCanvas isExploring={isExploring} />

      {/* 4. Editorial Typography & Hero Content */}
      <HeroOverlay
        isExploring={isExploring}
        onExplore={() => setIsExploring(true)}
      />

      {/* 5. Interactive Orbit Telemetry HUD (Shown when Exploring) */}
      {isExploring && (
        <OrbitalTelemetry onClose={() => setIsExploring(false)} />
      )}
    </main>
  );
}
