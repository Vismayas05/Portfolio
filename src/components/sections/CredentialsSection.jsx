import React from 'react';
import {
  personalProfile,
  certifications,
  achievementsAndLeadership,
} from '../../data/portfolioData';
import { Award, BadgeCheck, GraduationCap, Users, Mic } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function CredentialsSection() {
  const certRef = useScrollReveal({ selector: '.cert-card', y: 20, stagger: 0.08, start: 'top 86%' });
  const achRef = useScrollReveal({ selector: '.ach-card', y: 20, stagger: 0.08, start: 'top 86%' });
  const eduRef = useScrollReveal({ selector: '.edu-card', y: 20, stagger: 0.1, start: 'top 86%' });

  return (
    <div className="relative w-full space-y-24 px-6 sm:px-12 md:px-20 lg:px-28 py-24">
      {/* 06 // CERTIFICATIONS */}
      <section id="certifications" className="max-w-6xl w-full mx-auto scroll-mt-24">
        <div className="mb-10 border-b border-aqua/15 pb-5">
          <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full border border-aqua/25 bg-sapphire-deep/55 backdrop-blur-md mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-guppy" />
            <span className="text-[11px] font-mono tracking-widest text-aqua-crystal uppercase">
              06 // CERTIFICATIONS
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-sans font-light text-softwhite tracking-tight">
            Verified <span className="font-semibold text-aqua-crystal">Certifications</span>
          </h2>
        </div>

        <div ref={certRef} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {certifications.map((cert, idx) => (
            <div
              key={idx}
              className="cert-card pond-panel pond-panel-hover p-6 rounded-2xl border-l-2 border-l-aqua space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2 text-xs font-mono">
                <span className="inline-flex items-center space-x-2 text-aqua-crystal">
                  <BadgeCheck className="w-4 h-4 flex-shrink-0" />
                  <span>{cert.date}</span>
                </span>
                <span className="text-silver-muted/60">0{idx + 1}</span>
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-softwhite-pure">
                {cert.title}
              </h3>
              <div className="text-xs font-mono text-guppy-light">{cert.issuer}</div>
              <p className="text-xs text-softwhite-dim font-sans font-light leading-relaxed pt-1">
                {cert.scope}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 07 // ACHIEVEMENTS & LEADERSHIP */}
      <section id="achievements" className="max-w-6xl w-full mx-auto scroll-mt-24">
        <div className="mb-10 border-b border-aqua/15 pb-5">
          <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full border border-aqua/25 bg-sapphire-deep/55 backdrop-blur-md mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-guppy" />
            <span className="text-[11px] font-mono tracking-widest text-aqua-crystal uppercase">
              07 // ACHIEVEMENTS &amp; LEADERSHIP
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-sans font-light text-softwhite tracking-tight">
            Achievements &amp; <span className="font-semibold text-aqua-crystal">Leadership</span>
          </h2>
        </div>

        <div ref={achRef} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {achievementsAndLeadership.map((item, idx) => {
            const Icon = idx === 1 ? Mic : idx === 2 ? Users : Award;
            return (
              <div
                key={idx}
                className="ach-card pond-panel pond-panel-hover p-6 rounded-2xl space-y-3"
              >
                <div className="flex items-center justify-between border-b border-aqua/15 pb-3">
                  <div className="flex items-center space-x-2 text-guppy-light">
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span className="text-xs font-mono uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-silver-muted">0{idx + 1}</span>
                </div>

                <h3 className="text-base sm:text-lg font-medium text-softwhite-pure">
                  {item.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {item.roles.map((role) => (
                    <span
                      key={role}
                      className="px-2.5 py-1 rounded-md border border-aqua/15 bg-sapphire-abyss/65 text-[11px] font-mono text-silver-light"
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
      </section>

      {/* 08 // EDUCATION */}
      <section id="education" className="max-w-6xl w-full mx-auto scroll-mt-24">
        <div className="mb-10 border-b border-aqua/15 pb-5">
          <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full border border-aqua/25 bg-sapphire-deep/55 backdrop-blur-md mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-guppy" />
            <span className="text-[11px] font-mono tracking-widest text-aqua-crystal uppercase">
              08 // EDUCATION
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-sans font-light text-softwhite tracking-tight">
            Academic <span className="font-semibold text-aqua-crystal">Education</span>
          </h2>
        </div>

        <div ref={eduRef} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {personalProfile.educationHistory.map((edu, idx) => (
            <div
              key={idx}
              className={`edu-card pond-panel p-6 sm:p-7 rounded-2xl border-l-2 ${
                idx === 0 ? 'border-l-guppy' : 'border-l-turquoise'
              } space-y-3`}
            >
              <div className="flex items-center justify-between gap-2 text-xs font-mono">
                <span className="inline-flex items-center space-x-2 text-aqua-crystal">
                  <GraduationCap className="w-4 h-4 flex-shrink-0" />
                  <span>{edu.status}</span>
                </span>
                <span className="text-silver-muted">{edu.duration}</span>
              </div>

              <h3 className="text-lg sm:text-xl font-semibold text-softwhite-pure">
                {edu.degree}
              </h3>

              <p className="text-sm font-mono text-silver-light">{edu.institution}</p>

              <div className="pt-3 border-t border-aqua/10 flex items-center justify-between text-xs font-mono">
                <span className="text-silver-muted">ACADEMIC RECORD</span>
                <span className="px-2.5 py-1 rounded-md border border-guppy/35 bg-guppy/15 text-guppy-amber font-semibold">
                  {edu.score}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
