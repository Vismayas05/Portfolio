import React from 'react';
import { personalProfile } from '../../data/portfolioData';
import { Compass, Sparkles, GraduationCap, Code2, ShieldAlert } from 'lucide-react';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 py-28"
    >
      <div className="max-w-5xl">
        {/* Section Index Header */}
        <div className="inline-flex items-center space-x-2.5 px-3 py-1 rounded-full border border-gold/30 bg-espresso-dark/60 backdrop-blur-md mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
          <span className="text-[11px] font-mono tracking-widest text-gold uppercase">
            SECTION 02 // ABOUT & TRAJECTORY
          </span>
        </div>

        <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-light text-ivory tracking-tight mb-8">
          About <span className="italic font-serif text-gold-gradient">Vismaya S</span>
        </h2>

        {/* Authentic Personal Statement */}
        <div className="space-y-6 text-base sm:text-lg md:text-xl text-ivory-light font-serif font-light leading-relaxed max-w-3xl mb-12">
          <p>
            {personalProfile.bio}
          </p>
        </div>

        {/* Education & Core Focus Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-gold/20 pt-8 max-w-4xl">
          {/* Academic Background */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-xs font-mono text-gold uppercase tracking-wider">
              <GraduationCap className="w-4 h-4" />
              <span>ACADEMIC FOUNDATION</span>
            </div>
            <h3 className="text-xl font-serif font-medium text-ivory">
              {personalProfile.education.degree}
            </h3>
            <p className="text-sm font-mono text-gold-light/90">
              {personalProfile.education.institution} • {personalProfile.education.year}
            </p>
            <p className="text-xs text-ivory-muted/80 font-mono">
              {personalProfile.education.location}
            </p>
          </div>

          {/* Professional Interests */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-xs font-mono text-gold uppercase tracking-wider">
              <Code2 className="w-4 h-4" />
              <span>CORE TECHNICAL INTERESTS</span>
            </div>
            <ul className="space-y-1.5 text-sm text-ivory-muted/90 font-sans">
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
    </section>
  );
}
