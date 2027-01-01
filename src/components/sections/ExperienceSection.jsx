import React from 'react';
import {
  internshipsAndLearning,
  campusAndWorkExperience,
  certifications,
} from '../../data/portfolioData';
import { Briefcase, Calendar, Compass, BadgeCheck } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function ExperienceSection() {
  const { internship, learningExperiences } = internshipsAndLearning;

  const headerRef = useScrollReveal({ y: 24, duration: 0.7 });
  const internRef = useScrollReveal({ y: 24, duration: 0.75, start: 'top 85%' });
  const learningRef = useScrollReveal({ selector: '.exp-card', y: 22, stagger: 0.1, start: 'top 85%' });
  const rolesRef = useScrollReveal({ selector: '.role-card', y: 22, stagger: 0.1, start: 'top 82%' });
  const certRef = useScrollReveal({ selector: '.cert-card', y: 20, stagger: 0.08, start: 'top 86%' });

  return (
    <section
      id="experience"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 py-28"
    >
      <div className="max-w-6xl w-full mx-auto space-y-12">
        {/* Section Header */}
        <div ref={headerRef}>
          <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full border border-sage/20 bg-pond-deep/65 backdrop-blur-md mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span className="text-[11px] font-mono tracking-widest text-gold-light uppercase">
              05 // EXPERIENCE
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-sage/15 pb-6">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-medium text-softwhite tracking-tight">
              Experience &amp; <span className="italic text-gold-light">Internships</span>
            </h2>
            <div className="text-xs font-mono text-sage-muted tracking-wider">
              TIMELINE // 2024 — PRESENT
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Technical Internships & Workshops */}
          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs font-mono text-gold-light uppercase tracking-widest flex items-center space-x-2 mb-2">
              <Briefcase className="w-4 h-4 flex-shrink-0" />
              <span>TECHNICAL INTERNSHIPS &amp; WORKSHOPS</span>
            </div>

            <div
              ref={internRef}
              className="pond-panel p-6 sm:p-7 rounded-2xl border-l-2 border-l-gold relative overflow-hidden"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-md bg-gold/15 border border-gold/40 text-gold-light text-xs font-mono font-medium">
                  {internship.grade}
                </span>
                <span className="text-xs font-mono text-sage-muted flex items-center space-x-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{internship.duration}</span>
                </span>
              </div>
              <h3 className="text-xl font-semibold text-softwhite-pure mb-1">{internship.program}</h3>
              <div className="text-sm font-mono text-sage-light mb-3">{internship.organization}</div>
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
                    <span className="text-xs font-mono text-sage-muted">{exp.date}</span>
                  </div>
                  <div className="text-xs font-mono text-gold-light mb-2">
                    {exp.organization}
                    {exp.affiliation && (
                      <span className="text-sage-muted ml-2">({exp.affiliation})</span>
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
            <div className="text-xs font-mono text-sage-light uppercase tracking-widest flex items-center space-x-2 mb-2">
              <Compass className="w-4 h-4 flex-shrink-0 text-gold-light" />
              <span>CAMPUS &amp; COORDINATION ROLES</span>
            </div>

            <div ref={rolesRef} className="space-y-4">
              {campusAndWorkExperience.map((item, idx) => (
                <div
                  key={idx}
                  className="role-card pond-panel pond-panel-hover p-5 sm:p-6 rounded-2xl space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sage/15 pb-2.5">
                    <span className="text-[11px] font-mono text-gold-light uppercase tracking-wider">
                      {item.type}
                    </span>
                    <span className="text-[11px] font-mono text-sage-muted">{item.duration}</span>
                  </div>

                  <h4 className="text-base sm:text-lg font-medium text-softwhite-pure">
                    {item.role}
                  </h4>
                  <div className="text-xs font-mono text-sage-light">{item.organization}</div>

                  <p className="text-xs text-softwhite-dim font-sans font-light leading-relaxed pt-1">
                    {item.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Verified Certifications */}
        <div className="pt-4">
          <div className="text-xs font-mono text-gold-light uppercase tracking-widest mb-5">
            Verified Certifications
          </div>
          <div ref={certRef} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                className="cert-card pond-panel pond-panel-hover p-6 rounded-2xl border-l-2 border-l-pond-sage space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="inline-flex items-center space-x-2 text-sage-light">
                    <BadgeCheck className="w-4 h-4 flex-shrink-0 text-gold-light" />
                    <span>{cert.date}</span>
                  </span>
                  <span className="text-sage-muted/60">0{idx + 1}</span>
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-softwhite-pure">
                  {cert.title}
                </h3>
                <div className="text-xs font-mono text-gold-light">{cert.issuer}</div>
                <p className="text-xs text-softwhite-dim font-sans font-light leading-relaxed pt-1">
                  {cert.scope}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
