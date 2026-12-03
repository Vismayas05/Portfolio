import React from 'react';
import { personalProfile, internshipsAndLearning, leadershipAndExtracurriculars } from '../../data/portfolioData';
import { Briefcase, Users, Mic, Award, Calendar, GraduationCap } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function ExperienceSection() {
  const { internship, learningExperiences } = internshipsAndLearning;

  const headerRef = useScrollReveal({ y: 24, duration: 0.7 });
  const eduRef = useScrollReveal({ y: 22, duration: 0.7, start: 'top 86%' });
  const internRef = useScrollReveal({ y: 24, duration: 0.75, start: 'top 85%' });
  const learningRef = useScrollReveal({ selector: '.exp-card', y: 22, stagger: 0.1, start: 'top 85%' });
  const leadershipRef = useScrollReveal({ selector: '.lead-card', y: 22, stagger: 0.1, start: 'top 82%' });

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
              05 // EXPERIENCE &amp; EDUCATION
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-sans font-light text-softwhite tracking-tight">
              Experience &amp; <span className="font-semibold text-aqua-crystal">Education</span>
            </h2>
            <div className="text-xs font-mono text-silver-muted tracking-wider">
              TIMELINE // 2024 — PRESENT
            </div>
          </div>
        </div>

        {/* Education Banner */}
        <div
          ref={eduRef}
          className="pond-panel p-6 rounded-2xl border-l-2 border-l-aqua mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start space-x-4">
            <div className="w-10 h-10 rounded-xl border border-aqua/25 bg-sapphire-abyss/70 flex items-center justify-center text-aqua-crystal flex-shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-mono text-aqua-crystal uppercase tracking-widest mb-1">
                UNDERGRADUATE EDUCATION
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-softwhite-pure">
                {personalProfile.education.degree}
              </h3>
              <p className="text-sm font-mono text-silver-light">
                {personalProfile.education.institution}
              </p>
            </div>
          </div>
          <div className="text-xs font-mono text-silver-muted sm:text-right">
            <div className="text-softwhite">{personalProfile.education.year}</div>
            <div>{personalProfile.education.location}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Internship + Technical Training */}
          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs font-mono text-guppy-light uppercase tracking-widest flex items-center space-x-2 mb-2">
              <Briefcase className="w-4 h-4 flex-shrink-0" />
              <span>INTERNSHIP &amp; TECHNICAL LEARNING</span>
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

          {/* Right: Volunteering & Community Leadership */}
          <div className="lg:col-span-5 space-y-6">
            <div className="text-xs font-mono text-turquoise-glow uppercase tracking-widest flex items-center space-x-2 mb-2">
              <Users className="w-4 h-4 flex-shrink-0" />
              <span>VOLUNTEERING &amp; LEADERSHIP</span>
            </div>

            <div ref={leadershipRef} className="space-y-4">
              {leadershipAndExtracurriculars.map((item, idx) => {
                const Icon = idx === 0 ? Users : idx === 2 ? Mic : Award;
                return (
                  <div
                    key={idx}
                    className="lead-card pond-panel pond-panel-hover p-5 sm:p-6 rounded-2xl space-y-3"
                  >
                    <div className="flex items-center justify-between border-b border-aqua/15 pb-3">
                      <div className="flex items-center space-x-2 text-aqua-crystal">
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        <span className="text-xs font-mono uppercase tracking-wider">
                          {item.category}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-silver-muted">0{idx + 1}</span>
                    </div>

                    <h4 className="text-base sm:text-lg font-medium text-softwhite-pure">{item.title}</h4>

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
          </div>
        </div>
      </div>
    </section>
  );
}
