import React from 'react';
import { Compass, Sparkles, Terminal } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';

export default function Navbar({ isExploring, onToggleExplore }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-30 px-6 py-5 md:px-12 md:py-7 flex items-center justify-between pointer-events-none">
      {/* Brand & Monogram */}
      <div className="flex items-center space-x-3 pointer-events-auto">
        <div className="relative flex items-center justify-center w-10 h-10 rounded-full border border-gold/40 bg-espresso-dark/70 backdrop-blur-md shadow-lg shadow-black/40">
          <span className="font-serif font-bold text-sm tracking-wider text-ivory">VS</span>
          <div className="absolute inset-0 rounded-full border border-gold/20 animate-spin-slow pointer-events-none" />
        </div>
        <div>
          <div className="text-xs uppercase tracking-mega font-mono font-medium text-ivory">
            VISMAYA ORBIT
          </div>
          <div className="text-[10px] tracking-widest text-gold/80 font-mono">
            EDITION // 2026
          </div>
        </div>
      </div>

      {/* Center Telemetry (Desktop Only) */}
      <div className="hidden lg:flex items-center space-x-6 text-[11px] font-mono tracking-widest text-ivory-muted/70 pointer-events-auto px-5 py-2 rounded-full border border-gold/15 bg-espresso-dark/50 backdrop-blur-md">
        <div className="flex items-center space-x-2">
          <Compass className="w-3.5 h-3.5 text-gold animate-pulse-subtle" />
          <span>{personalInfo.coordinates}</span>
        </div>
        <span className="text-bronze/50">•</span>
        <div className="flex items-center space-x-2">
          <span className="text-gold/90">{personalInfo.education.institution}</span>
        </div>
      </div>

      {/* Right System Status & Mode */}
      <div className="flex items-center space-x-4 pointer-events-auto">
        <div className="hidden sm:flex items-center space-x-2 text-[10px] font-mono tracking-wider px-3 py-1.5 rounded-full border border-gold/25 bg-espresso/60 backdrop-blur-sm text-ivory-muted">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          <span className="text-ivory-light">SYSTEM ONLINE</span>
        </div>

        <button
          onClick={onToggleExplore}
          className="text-[11px] font-mono uppercase tracking-widest px-4 py-2 rounded-full border border-gold/40 bg-espresso-light/40 hover:bg-gold/15 text-ivory hover:text-gold-light transition-all duration-300 backdrop-blur-md shadow-sm"
          title="Toggle Celestial Inspection Mode"
        >
          {isExploring ? "RETURN TO HERO" : "ORBIT TELEMETRY"}
        </button>
      </div>
    </header>
  );
}
