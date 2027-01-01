import React from 'react';
import { personalProfile, achievementsAndLeadership } from '../../data/portfolioData';
import { GraduationCap, Compass, Award, Users, Mic } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function AboutSection() {
  const headerRef = useScrollReveal({ y: 24, duration: 0.7 });
  const bioRef = useScrollReveal({ selector: '.bio-para', y: 22, stagger: 0.1, start: 'top 85%' });
  const portraitRef = useScrollReveal({ y: 26, duration: 0.8, start: 'top 84%' });
  const metaRef = useScrollReveal({ selector: '.about-card', y: 22, stagger: 0.12, start: 'top 85%' });
  const achRef = useScrollReveal({ selector: '.ach-card', y: 20, stagger: 0.08, start: 'top 86%' });

  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 py-28 select-none"
    >
      <div className="max-w-6xl w-full mx-auto space-y-12">
        {/* Section Header */}
        <div ref={headerRef} className="border-b border-sage/15 pb-6">
          <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full border border-sage/20 bg-pond-deep/65 backdrop-blur-md mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span className="text-[11px] font-mono tracking-widest text-gold-light uppercase">
              02 // ABOUT ME
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-medium text-softwhite tracking-tight">
              About <span className="italic text-gold-light">Vismaya S</span>
            </h2>
            <p className="text-xs font-mono text-sage-muted tracking-wider max-w-xs">
              Full-stack architecture, practical AI exploration, and continuous engineering growth.
            </p>
          </div>
        </div>

        {/* Bio + Real Portrait + Education & Focus */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div ref={bioRef} className="pond-panel p-7 sm:p-9 rounded-2xl space-y-5">
              {personalProfile.aboutText.map((para, idx) => (
                <p
                  key={idx}
                  className={`bio-para font-sans leading-relaxed ${
                    idx === 0
                      ? 'text-lg sm:text-xl text-softwhite-pure font-normal'
                      : 'text-sm sm:text-base text-softwhite-dim font-light'
                  }`}
                >
                  {para}
                </p>
              ))}
            </div>

            <div ref={metaRef} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="about-card pond-panel p-6 rounded-2xl border-l-2 border-l-gold space-y-3">
                <div className="flex items-center space-x-2 text-xs font-mono text-gold-light uppercase tracking-wider">
                  <GraduationCap className="w-4 h-4 flex-shrink-0" />
                  <span>EDUCATION</span>
                </div>
                {personalProfile.educationHistory.map((edu, idx) => (
                  <div
                    key={idx}
                    className={idx > 0 ? 'pt-3 border-t border-sage/15 space-y-1' : 'space-y-1'}
                  >
                    <h3 className="text-sm font-semibold text-softwhite-pure">{edu.degree}</h3>
                    <p className="text-xs font-mono text-sage-light">{edu.institution}</p>
                    <div className="text-[11px] font-mono text-sage-muted flex justify-between pt-0.5">
                      <span>{edu.duration}</span>
                      <span className="text-gold-light">{edu.score}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="about-card pond-panel p-6 rounded-2xl border-l-2 border-l-pond-sage space-y-3">
                <div className="flex items-center space-x-2 text-xs font-mono text-sage-light uppercase tracking-wider">
                  <Compass className="w-4 h-4 flex-shrink-0" />
                  <span>FOCUS AREAS</span>
                </div>
                <ul className="space-y-2.5 pt-1">
                  {personalProfile.interests.map((item, idx) => (
                    <li key={idx} className="flex items-center space-x-2.5 text-xs sm:text-sm text-softwhite-dim">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right: Real Portrait Frame */}
          <div ref={portraitRef} className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm pond-panel p-3.5 rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-gold/60 pointer-events-none z-10" />
              <div className="absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-gold/60 pointer-events-none z-10" />
              <div className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-sage/60 pointer-events-none z-10" />
              <div className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-sage/60 pointer-events-none z-10" />

              <div className="aspect-[4/5] w-full rounded-xl overflow-hidden bg-pond-abyss border border-sage/15 flex items-center justify-center">
                <img
                  src={personalProfile.portrait}
                  alt="Vismaya S — Computer Science & Engineering Student"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = personalProfile.portraitFallback;
                  }}
                />
              </div>

              <div className="pt-3 px-2 flex items-center justify-between text-[11px] font-mono text-sage-muted">
                <span className="text-gold-light">VISMAYA S</span>
                <span className="text-sage-light/85">KERALA, INDIA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements & Leadership (integrated cleanly inside About Me) */}
        <div className="pt-4">
          <div className="text-xs font-mono text-gold-light uppercase tracking-widest mb-5">
            Achievements &amp; Leadership
          </div>
          <div ref={achRef} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {achievementsAndLeadership.map((item, idx) => {
              const Icon = idx === 1 ? Mic : idx === 2 ? Users : Award;
              return (
                <div
                  key={idx}
                  className="ach-card pond-panel pond-panel-hover p-6 rounded-2xl space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-sage/15 pb-3">
                    <div className="flex items-center space-x-2 text-gold-light">
                      <Icon className="w-4 h-4 flex-shrink-0" />
                      <span className="text-xs font-mono uppercase tracking-wider">
                        {item.category}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-sage-muted">0{idx + 1}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-medium text-softwhite-pure">
                    {item.title}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {item.roles.map((role) => (
                      <span
                        key={role}
                        className="px-2.5 py-1 rounded-md border border-sage/15 bg-pond-abyss/65 text-[11px] font-mono text-sage-light"
                      >
                        {role}
                      </span>
                    ))}
                  </div>

                  <p className="text-xs text-softwhite-dim font-sans font-light leading-relaxed">
                    {item.details}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
