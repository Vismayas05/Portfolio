import React from 'react';
import { personalProfile } from '../../data/portfolioData';
import { GraduationCap, Compass } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function AboutSection() {
  const headerRef = useScrollReveal({ y: 24, duration: 0.7 });
  const bioRef = useScrollReveal({ selector: '.bio-para', y: 22, stagger: 0.1, start: 'top 85%' });
  const portraitRef = useScrollReveal({ y: 26, duration: 0.8, start: 'top 84%' });
  const metaRef = useScrollReveal({ selector: '.about-card', y: 22, stagger: 0.12, start: 'top 85%' });

  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 py-28 select-none"
    >
      <div className="max-w-6xl w-full mx-auto">
        {/* Section Header */}
        <div ref={headerRef} className="mb-12 border-b border-aqua/15 pb-6">
          <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full border border-aqua/25 bg-sapphire-deep/55 backdrop-blur-md mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-guppy" />
            <span className="text-[11px] font-mono tracking-widest text-aqua-crystal uppercase">
              02 // ABOUT ME
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-sans font-light text-softwhite tracking-tight">
              About <span className="font-semibold text-aqua-crystal">Vismaya S</span>
            </h2>
            <p className="text-xs font-mono text-silver-muted tracking-wider max-w-xs">
              Full-stack architecture, practical AI exploration, and continuous engineering growth.
            </p>
          </div>
        </div>

        {/* Clean Editorial Layout: Bio + Real Portrait + Education/Interests */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Personal Introduction & Academic/Focus Pillars */}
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
              <div className="about-card pond-panel p-6 rounded-2xl border-l-2 border-l-guppy space-y-2">
                <div className="flex items-center space-x-2 text-xs font-mono text-guppy-light uppercase tracking-wider">
                  <GraduationCap className="w-4 h-4 flex-shrink-0" />
                  <span>EDUCATION</span>
                </div>
                <h3 className="text-base font-semibold text-softwhite-pure">
                  {personalProfile.education.degree}
                </h3>
                <p className="text-xs sm:text-sm font-mono text-aqua-crystal">
                  {personalProfile.education.institution}
                </p>
                <div className="text-[11px] font-mono text-silver-muted pt-2 border-t border-aqua/10 flex justify-between">
                  <span>{personalProfile.education.year}</span>
                  <span>{personalProfile.education.location}</span>
                </div>
              </div>

              <div className="about-card pond-panel p-6 rounded-2xl border-l-2 border-l-turquoise space-y-3">
                <div className="flex items-center space-x-2 text-xs font-mono text-turquoise-glow uppercase tracking-wider">
                  <Compass className="w-4 h-4 flex-shrink-0" />
                  <span>FOCUS AREAS</span>
                </div>
                <ul className="space-y-2">
                  {personalProfile.interests.map((item, idx) => (
                    <li key={idx} className="flex items-center space-x-2.5 text-xs sm:text-sm text-softwhite-dim">
                      <span className="w-1.5 h-1.5 rounded-full bg-aqua flex-shrink-0" />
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
              {/* Subtle Aqua-Gold Corner Accents */}
              <div className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-aqua/60 pointer-events-none z-10" />
              <div className="absolute top-2.5 right-2.5 w-3 h-3 border-t-2 border-r-2 border-aqua/60 pointer-events-none z-10" />
              <div className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b-2 border-l-2 border-guppy/70 pointer-events-none z-10" />
              <div className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-guppy/70 pointer-events-none z-10" />

              <div className="aspect-[4/5] w-full rounded-xl overflow-hidden bg-sapphire-abyss border border-aqua/15 flex items-center justify-center">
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

              <div className="pt-3 px-2 flex items-center justify-between text-[11px] font-mono text-silver-muted">
                <span className="text-guppy-light">VISMAYA S</span>
                <span className="text-aqua-crystal/80">KERALA, INDIA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
