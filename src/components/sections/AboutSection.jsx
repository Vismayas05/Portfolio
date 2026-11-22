import React from 'react';
import { personalProfile } from '../../data/portfolioData';
import { GraduationCap, Code2 } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function AboutSection() {
  const headerRef = useScrollReveal({ y: 24, duration: 0.7 });
  const textRef = useScrollReveal({ selector: 'p', y: 24, stagger: 0.1, start: 'top 85%' });
  const credRef = useScrollReveal({ selector: '.cred-col', y: 20, stagger: 0.12, start: 'top 85%' });
  const portraitRef = useScrollReveal({ y: 30, duration: 0.8, start: 'top 82%' });

  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 py-28"
    >
      <div className="max-w-6xl w-full mx-auto">
        {/* Section Header */}
        <div ref={headerRef}>
          <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full border border-silver/20 bg-graphite-card/60 backdrop-blur-md mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span className="text-[11px] font-mono tracking-widest text-silver-light uppercase">
              01 // PROFILE &amp; TRAJECTORY
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-sans font-light text-softwhite tracking-tight mb-10">
            About <span className="font-normal text-silver-gold">Vismaya S.</span>
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Narrative Panel */}
          <div className="lg:col-span-7 tunnel-panel p-7 sm:p-10 rounded-2xl space-y-6">
            <div ref={textRef} className="space-y-4 text-base sm:text-lg text-softwhite-dim font-sans font-light leading-relaxed">
              {personalProfile.aboutText.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div ref={credRef} className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-silver/10">
              {/* Academic */}
              <div className="cred-col space-y-2">
                <div className="flex items-center space-x-2 text-xs font-mono text-gold uppercase tracking-wider">
                  <GraduationCap className="w-4 h-4 flex-shrink-0" />
                  <span>ACADEMIC FOUNDATION</span>
                </div>
                <h3 className="text-base font-medium text-softwhite">{personalProfile.education.degree}</h3>
                <p className="text-sm font-mono text-silver-light">{personalProfile.education.institution}</p>
                <p className="text-xs text-silver-muted font-mono">
                  {personalProfile.education.year} • {personalProfile.education.location}
                </p>
              </div>

              {/* Interests */}
              <div className="cred-col space-y-2">
                <div className="flex items-center space-x-2 text-xs font-mono text-gold uppercase tracking-wider">
                  <Code2 className="w-4 h-4 flex-shrink-0" />
                  <span>CORE EXPLORATIONS</span>
                </div>
                <ul className="space-y-1.5">
                  {personalProfile.interests.map((item, i) => (
                    <li key={i} className="flex items-center space-x-2 text-xs sm:text-sm text-silver-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold/70 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right: Portrait Frame */}
          <div ref={portraitRef} className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm tunnel-panel p-3.5 rounded-2xl overflow-hidden shadow-2xl">
              {/* Corner accent brackets */}
              <div className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-gold/70 pointer-events-none" />
              <div className="absolute top-2.5 right-2.5 w-3 h-3 border-t-2 border-r-2 border-gold/70 pointer-events-none" />
              <div className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b-2 border-l-2 border-gold/70 pointer-events-none" />
              <div className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-gold/70 pointer-events-none" />

              {/* Portrait image */}
              <div className="aspect-[4/5] w-full rounded-xl overflow-hidden bg-graphite-deep border border-silver/10 flex items-center justify-center">
                <img
                  src={personalProfile.portrait}
                  alt="Vismaya S. - CS Undergraduate"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = personalProfile.portraitFallback;
                  }}
                />
              </div>

              <div className="pt-3 px-2 flex items-center justify-between text-[11px] font-mono text-silver-muted">
                <span className="text-gold">PORTRAIT</span>
                <span>{personalProfile.name}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
