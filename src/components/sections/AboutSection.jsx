import React from 'react';
import { personalProfile } from '../../data/portfolioData';
import { GraduationCap, Code2, Compass } from 'lucide-react';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 py-28"
    >
      <div className="max-w-6xl w-full mx-auto">
        {/* Section Header */}
        <div className="inline-flex items-center space-x-2.5 px-3 py-1 rounded-full border border-silver/20 bg-graphite-card/60 backdrop-blur-md mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
          <span className="text-[11px] font-mono tracking-widest text-silver-light uppercase">
            DESTINATION 01 // ARCHITECTURAL PROFILE
          </span>
        </div>

        <h2 className="text-4xl sm:text-5xl md:text-6xl font-sans font-light text-softwhite tracking-tight mb-10">
          About <span className="font-serif italic text-silver-gold">Vismaya S.</span>
        </h2>

        {/* Integrated Grid: Architectural Panel + Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Authentic Narrative */}
          <div className="lg:col-span-7 tunnel-panel p-8 sm:p-10 rounded-2xl space-y-6">
            <div className="space-y-4 text-base sm:text-lg text-softwhite-dim font-sans font-light leading-relaxed">
              {personalProfile.aboutText.map((paragraph, idx) => (
                <p key={idx} className="leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Academic Credentials & Interests */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-silver/10">
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-xs font-mono text-gold uppercase tracking-wider">
                  <GraduationCap className="w-4 h-4" />
                  <span>ACADEMIC FOUNDATION</span>
                </div>
                <h3 className="text-base sm:text-lg font-medium text-softwhite">
                  {personalProfile.education.degree}
                </h3>
                <p className="text-sm font-mono text-silver-light">
                  {personalProfile.education.institution}
                </p>
                <p className="text-xs text-silver-muted font-mono">
                  {personalProfile.education.year} • {personalProfile.education.location}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-xs font-mono text-gold uppercase tracking-wider">
                  <Code2 className="w-4 h-4" />
                  <span>CORE EXPLORATIONS</span>
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-silver-light font-sans">
                  {personalProfile.interests.map((interest, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold/70" />
                      <span>{interest}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Visually Integrated Portrait Frame */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-sm rounded-2xl tunnel-panel p-3.5 overflow-hidden">
              {/* Corner brackets */}
              <div className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-gold/70 pointer-events-none" />
              <div className="absolute top-2.5 right-2.5 w-3 h-3 border-t-2 border-r-2 border-gold/70 pointer-events-none" />
              <div className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b-2 border-l-2 border-gold/70 pointer-events-none" />
              <div className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-gold/70 pointer-events-none" />

              {/* Portrait Image with graceful fallback */}
              <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-graphite-deep border border-silver/10 flex items-center justify-center">
                <img
                  src={personalProfile.portrait}
                  alt="Vismaya S. - Portrait"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = personalProfile.portraitFallback;
                  }}
                />
              </div>

              <div className="pt-3 px-2 flex items-center justify-between text-[11px] font-mono text-silver-muted">
                <span className="text-gold">PORTRAIT // IDENTIFICATION</span>
                <span>{personalProfile.name}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
