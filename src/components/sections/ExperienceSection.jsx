import React from 'react';
import { internshipsAndLearning, leadershipAndExtracurriculars } from '../../data/portfolioData';
import { Briefcase, Award, Users, Mic, Calendar } from 'lucide-react';

export default function ExperienceSection() {
  const { internship, learningExperiences } = internshipsAndLearning;

  return (
    <section
      id="experience"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 py-28"
    >
      <div className="max-w-6xl w-full mx-auto">
        {/* Section Header */}
        <div className="inline-flex items-center space-x-2.5 px-3 py-1 rounded-full border border-silver/20 bg-graphite-card/60 backdrop-blur-md mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
          <span className="text-[11px] font-mono tracking-widest text-silver-light uppercase">
            DESTINATION 04 // CHRONOLOGY & LEADERSHIP
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-sans font-light text-softwhite tracking-tight">
              Experience & <span className="font-serif italic text-silver-gold">Trajectory</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-softwhite-muted font-sans font-light max-w-xl">
              Verified internships, technical certifications, civic volunteering, and campus leadership roles.
            </p>
          </div>
          <div className="mt-4 md:mt-0 text-xs font-mono text-silver-muted tracking-wider">
            TIMELINE TRAJECTORY // 2024 — PRESENT
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Professional Internship & Technical Programmes */}
          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs font-mono text-gold uppercase tracking-widest flex items-center space-x-2">
              <Briefcase className="w-4 h-4" />
              <span>INDUSTRY INTERNSHIP & TECHNICAL EDUCATION</span>
            </div>

            {/* Featured Internship: ICT Academy of Kerala */}
            <div className="tunnel-panel p-6 sm:p-7 rounded-2xl relative overflow-hidden border-l-2 border-l-gold">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-md bg-gold/15 border border-gold/30 text-gold-shimmer text-xs font-mono">
                  {internship.grade}
                </span>
                <span className="text-xs font-mono text-silver-muted flex items-center space-x-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{internship.duration}</span>
                </span>
              </div>

              <h3 className="text-xl font-medium text-softwhite mb-1">
                {internship.program}
              </h3>
              <div className="text-sm font-mono text-silver-light mb-3">
                {internship.organization}
              </div>
              <p className="text-xs sm:text-sm text-softwhite-muted leading-relaxed font-sans font-light">
                {internship.details}
              </p>
            </div>

            {/* Structured Learning Programmes */}
            <div className="space-y-4">
              {learningExperiences.map((exp, idx) => (
                <div
                  key={idx}
                  className="tunnel-panel tunnel-panel-hover p-5 rounded-xl flex flex-col justify-between"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h4 className="text-base font-medium text-softwhite">
                      {exp.program}
                    </h4>
                    <span className="text-xs font-mono text-silver-muted">
                      {exp.date}
                    </span>
                  </div>

                  <div className="text-xs font-mono text-gold mb-2">
                    {exp.organization} {exp.affiliation ? `(${exp.affiliation})` : ''}
                  </div>

                  <p className="text-xs text-softwhite-muted font-sans font-light leading-relaxed">
                    {exp.details}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Leadership, Volunteering & Oratory */}
          <div className="lg:col-span-5 space-y-6">
            <div className="text-xs font-mono text-gold uppercase tracking-widest flex items-center space-x-2">
              <Users className="w-4 h-4" />
              <span>LEADERSHIP & STEWARDSHIP</span>
            </div>

            <div className="space-y-4">
              {leadershipAndExtracurriculars.map((item, idx) => {
                const IconComponent = idx === 0 ? Users : idx === 1 ? Mic : Award;
                return (
                  <div
                    key={idx}
                    className="tunnel-panel tunnel-panel-hover p-5 sm:p-6 rounded-2xl space-y-3"
                  >
                    <div className="flex items-center justify-between border-b border-silver/10 pb-3">
                      <div className="flex items-center space-x-2 text-gold">
                        <IconComponent className="w-4 h-4" />
                        <span className="text-xs font-mono uppercase tracking-wider">
                          {item.category}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-silver-muted">
                        ROLE 0{idx + 1}
                      </span>
                    </div>

                    <h4 className="text-base sm:text-lg font-medium text-softwhite">
                      {item.title}
                    </h4>

                    {/* Roles Badges */}
                    <div className="flex flex-wrap gap-2">
                      {item.roles.map((role) => (
                        <span
                          key={role}
                          className="px-2.5 py-1 rounded-md border border-silver/15 bg-graphite-deep text-[11px] font-mono text-silver-light"
                        >
                          {role}
                        </span>
                      ))}
                    </div>

                    <p className="text-xs text-softwhite-muted font-sans font-light leading-relaxed">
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
