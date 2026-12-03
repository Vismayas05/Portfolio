import React from 'react';
import { personalProfile } from '../../data/portfolioData';
import { GraduationCap, Compass } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function AboutSection() {
  const headerRef = useScrollReveal({ y: 24, duration: 0.7 });
  const bioRef = useScrollReveal({ selector: '.bio-para', y: 22, stagger: 0.1, start: 'top 85%' });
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

        {/* Clean, Readable Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Personal Introduction */}
          <div ref={bioRef} className="lg:col-span-7 pond-panel p-7 sm:p-10 rounded-2xl space-y-5">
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

          {/* Right: Academic Foundation & Core Interests */}
          <div ref={metaRef} className="lg:col-span-5 space-y-6">
            <div className="about-card pond-panel p-6 sm:p-7 rounded-2xl border-l-2 border-l-guppy space-y-2.5">
              <div className="flex items-center space-x-2 text-xs font-mono text-guppy-light uppercase tracking-wider">
                <GraduationCap className="w-4 h-4 flex-shrink-0" />
                <span>EDUCATION</span>
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-softwhite-pure">
                {personalProfile.education.degree}
              </h3>
              <p className="text-sm font-mono text-aqua-crystal">
                {personalProfile.education.institution}
              </p>
              <div className="text-xs font-mono text-silver-muted pt-2 border-t border-aqua/10 flex justify-between">
                <span>{personalProfile.education.year}</span>
                <span>{personalProfile.education.location}</span>
              </div>
            </div>

            <div className="about-card pond-panel p-6 sm:p-7 rounded-2xl border-l-2 border-l-turquoise space-y-3.5">
              <div className="flex items-center space-x-2 text-xs font-mono text-turquoise-glow uppercase tracking-wider">
                <Compass className="w-4 h-4 flex-shrink-0" />
                <span>FOCUS AREAS</span>
              </div>
              <ul className="space-y-2.5">
                {personalProfile.interests.map((item, idx) => (
                  <li key={idx} className="flex items-center space-x-3 text-sm text-softwhite-dim">
                    <span className="w-1.5 h-1.5 rounded-full bg-aqua flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
