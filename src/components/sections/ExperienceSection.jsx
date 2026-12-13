import React from 'react';
import { internshipsAndLearning, campusAndWorkExperience } from '../../data/portfolioData';
import { Briefcase, Calendar, Compass } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function ExperienceSection() {
  const { internship, learningExperiences } = internshipsAndLearning;

  const headerRef = useScrollReveal({ y: 24, duration: 0.7 });
  const internRef = useScrollReveal({ y: 24, duration: 0.75, start: 'top 85%' });
  const learningRef = useScrollReveal({ selector: '.exp-card', y: 22, stagger: 0.1, start: 'top 85%' });
  const rolesRef = useScrollReveal({ selector: '.role-card', y: 22, stagger: 0.1, start: 'top 82%' });

  return (
    <section
      id="experience"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 py-28"
    >
      <div className="max-w-6xl w-full mx-auto">
        {/* Section Header */}
        <div ref={headerRef}>
          <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full border border-aqua/25 bg-sapphire-deep/55 backdrop-blur-md mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-guppy" />
            <span className="text-[11px] font-mono tracking-widest text-aqua-crystal uppercase">
              05 // EXPERIENCE &amp; INTERNSHIPS
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-sans font-light text-softwhite tracking-tight">
              Experience &amp; <span className="font-semibold text-aqua-crystal">Internships</span>
            </h2>
            <div className="text-xs font-mono text-silver-muted tracking-wider">
              TIMELINE // 2024 — PRESENT
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Technical Internships & Workshops */}
          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs font-mono text-guppy-light uppercase tracking-widest flex items-center space-x-2 mb-2">
              <Briefcase className="w-4 h-4 flex-shrink-0" />
              <span>TECHNICAL INTERNSHIPS &amp; WORKSHOPS</span>
            </div>

            <div
              ref={internRef}
              className="pond-panel p-6 sm:p-7 rounded-2xl border-l-2 border-l-guppy relative overflow-hidden"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-md bg-guppy/15 border border-guppy/40 text-guppy-amber text-xs font-mono font-medium">
                  {internship.grade}
                </span>
                <span className="text-xs font-mono text-silver-muted flex items-center space-x-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{internship.duration}</span>
                </span>
              </div>
              <h3 className="text-xl font-semibold text-softwhite-pure mb-1">{internship.program}</h3>
              <div className="text-sm font-mono text-aqua-crystal mb-3">{internship.organization}</div>
              <p className="text-xs sm:text-sm text-softwhite-dim leading-relaxed font-sans font-light">
                {internship.details}
              </p>
            </div>

            <div ref={learningRef} className="space-y-4">
              {learningExperiences.map((exp, idx) => (
                <div
                  key={idx}
                  className="exp-card pond-panel pond-panel-hover p-5 rounded-xl"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h4 className="text-base font-medium text-softwhite-pure">{exp.program}</h4>
                    <span className="text-xs font-mono text-silver-muted">{exp.date}</span>
                  </div>
                  <div className="text-xs font-mono text-aqua-crystal mb-2">
                    {exp.organization}
                    {exp.affiliation && (
                      <span className="text-silver-muted ml-2">({exp.affiliation})</span>
                    )}
                  </div>
                  <p className="text-xs text-softwhite-dim font-sans font-light leading-relaxed">
                    {exp.details}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Campus Roles & Coordination Experience */}
          <div className="lg:col-span-5 space-y-6">
            <div className="text-xs font-mono text-turquoise-glow uppercase tracking-widest flex items-center space-x-2 mb-2">
              <Compass className="w-4 h-4 flex-shrink-0" />
              <span>CAMPUS &amp; COORDINATION ROLES</span>
            </div>

            <div ref={rolesRef} className="space-y-4">
              {campusAndWorkExperience.map((item, idx) => (
                <div
                  key={idx}
                  className="role-card pond-panel pond-panel-hover p-5 sm:p-6 rounded-2xl space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-aqua/15 pb-2.5">
                    <span className="text-[11px] font-mono text-aqua-crystal uppercase tracking-wider">
                      {item.type}
                    </span>
                    <span className="text-[11px] font-mono text-silver-muted">{item.duration}</span>
                  </div>

                  <h4 className="text-base sm:text-lg font-medium text-softwhite-pure">
                    {item.role}
                  </h4>
                  <div className="text-xs font-mono text-guppy-light">{item.organization}</div>

                  <p className="text-xs text-softwhite-dim font-sans font-light leading-relaxed pt-1">
                    {item.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
