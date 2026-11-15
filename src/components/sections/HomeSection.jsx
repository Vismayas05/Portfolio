import React from 'react';
import { personalProfile } from '../../data/portfolioData';
import { ArrowDown, Sparkles, Orbit } from 'lucide-react';

export default function HomeSection({ onExplore }) {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col justify-between px-6 sm:px-12 md:px-20 lg:px-28 pt-32 pb-14 select-none"
    >
      {/* Top Editorial Kicker */}
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center space-x-2.5 px-3 py-1 rounded-full border border-gold/30 bg-espresso-dark/60 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          <span className="text-[11px] font-mono tracking-widest text-gold uppercase">
            IMMERSIVE 3D PORTFOLIO // 2026
          </span>
        </div>

        <div className="hidden sm:flex items-center space-x-2 text-xs font-mono text-ivory-muted/70 tracking-wider">
          <span>{personalProfile.coordinates}</span>
        </div>
      </div>

      {/* Hero Core Content */}
      <div className="my-auto max-w-4xl">
        <div className="text-xs sm:text-sm font-mono tracking-mega text-gold uppercase mb-3">
          PORTFOLIO ARCHIVE
        </div>

        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-serif font-light tracking-tight text-ivory leading-[0.98] mb-6">
          <span>Vismaya</span>
          <span className="text-gold-gradient italic font-serif ml-4">S</span>
        </h1>

        <div className="flex flex-wrap items-center gap-3 text-sm sm:text-base md:text-xl font-mono text-ivory-light mb-6 tracking-wide">
          <span className="text-gold font-medium">Computer Science & Engineering Student</span>
          <span className="text-bronze">•</span>
          <span className="text-ivory">Full Stack Development</span>
          <span className="text-bronze">•</span>
          <span className="text-ivory-light">AI Engineering</span>
        </div>

        <p className="text-sm sm:text-base text-ivory-muted/90 font-sans font-light leading-relaxed max-w-2xl mb-10">
          {personalProfile.education.degree} at {personalProfile.education.institution} ({personalProfile.education.year}).
          Crafting thoughtful full-stack web experiences and exploring intelligent computational systems in Kerala, India.
        </p>

        {/* Enter / Explore Interaction */}
        <div className="flex items-center space-x-4">
          <button
            onClick={onExplore}
            className="group inline-flex items-center space-x-3 px-8 py-4 rounded-full border border-gold/60 bg-espresso/80 hover:bg-gold/20 text-ivory hover:text-gold-light transition-all duration-500 shadow-xl shadow-black/40 hover:border-gold active:scale-95"
          >
            <div className="w-6 h-6 rounded-full border border-gold/60 flex items-center justify-center bg-espresso group-hover:rotate-180 transition-transform duration-700">
              <Orbit className="w-3.5 h-3.5 text-gold" />
            </div>
            <span className="text-xs sm:text-sm font-mono tracking-widest uppercase font-medium">
              EXPLORE MY WORLD
            </span>
            <ArrowDown className="w-4 h-4 text-gold group-hover:translate-y-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Bottom Metadata Bar */}
      <div className="pt-8 border-t border-gold/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-ivory-muted/70">
        <div>SCROLL TO NAVIGATE THE 3D ENVIRONMENT</div>
        <div className="text-gold-light/80">{personalProfile.status}</div>
      </div>
    </section>
  );
}
