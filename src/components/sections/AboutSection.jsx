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
        <div className="inline-flex items-center space-x-2.5 px-3 py-1 rounded-full border border-gold/30 bg-espresso-dark/60 backdrop-blur-md mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
          <span className="text-[11px] font-mono tracking-widest text-gold uppercase">
            SECTION 02 // ABOUT & TRAJECTORY
          </span>
        </div>

        <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-light text-ivory tracking-tight mb-10">
          About <span className="italic font-serif text-gold-gradient">Vismaya S.</span>
        </h2>

        {/* Integrated Grid: Narrative + Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Authentic Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-base sm:text-lg text-ivory-light font-serif font-light leading-relaxed">
              {personalProfile.aboutText.map((paragraph, idx) => (
                <p key={idx} className="leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Academic Credentials & Interests */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-gold/20">
              <div className="space-y-1.5">
                <div className="flex items-center space-x-2 text-xs font-mono text-gold uppercase tracking-wider">
                  <GraduationCap className="w-4 h-4" />
                  <span>ACADEMIC FOUNDATION</span>
                </div>
                <h3 className="text-lg font-serif font-medium text-ivory">
                  {personalProfile.education.degree}
                </h3>
                <p className="text-sm font-mono text-gold-light/90">
                  {personalProfile.education.institution}
                </p>
                <p className="text-xs text-ivory-muted/80 font-mono">
                  {personalProfile.education.year} • {personalProfile.education.location}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center space-x-2 text-xs font-mono text-gold uppercase tracking-wider">
                  <Code2 className="w-4 h-4" />
                  <span>CORE EXPLORATIONS</span>
                </div>
                <ul className="space-y-1 text-xs sm:text-sm text-ivory-muted/90 font-sans">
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
            <div className="relative w-full max-w-sm rounded-2xl border border-gold/30 bg-espresso-dark/60 backdrop-blur-md p-3 overflow-hidden shadow-2xl">
              {/* Outer decorative corner brackets */}
              <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-gold pointer-events-none" />
              <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-gold pointer-events-none" />
              <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-gold pointer-events-none" />
              <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-gold pointer-events-none" />

              {/* Portrait Image with graceful fallback */}
              <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-espresso-deep border border-gold/20 flex items-center justify-center">
                <img
                  src={personalProfile.portrait}
                  alt="Vismaya S. - Portrait"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Falls back cleanly to stylized SVG placeholder if portrait.jpg is not yet added
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = personalProfile.portraitFallback;
                  }}
                />
              </div>

              <div className="pt-3 px-1 flex items-center justify-between text-[10px] font-mono text-gold/80">
                <span>PORTRAIT // ARCHIVE</span>
                <span className="text-ivory-muted/60">{personalProfile.name}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
