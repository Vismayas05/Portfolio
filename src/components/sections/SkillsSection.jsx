import React from 'react';
import { technicalSkills } from '../../data/portfolioData';
import { Code, Layout, Server, Database, Sparkles, BookOpen } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const PRACTICAL_ICONS = [Code, Layout, Server, Database];

export default function SkillsSection() {
  const headerRef = useScrollReveal({ y: 24, duration: 0.7 });
  const practicalRef = useScrollReveal({ selector: '.skill-panel', y: 28, stagger: 0.08, start: 'top 85%' });
  const exploringRef = useScrollReveal({ y: 24, duration: 0.75, start: 'top 85%' });
  const cwRef = useScrollReveal({ y: 20, duration: 0.7, start: 'top 88%' });

  return (
    <section
      id="skills"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 py-28"
    >
      <div className="max-w-6xl w-full mx-auto">
        {/* Section Header */}
        <div ref={headerRef}>
          <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full border border-silver/20 bg-graphite-card/60 backdrop-blur-md mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span className="text-[11px] font-mono tracking-widest text-silver-light uppercase">
              02 // TECHNICAL CAPABILITIES
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-sans font-light text-softwhite tracking-tight">
              Technical <span className="font-normal text-silver-gold">Architecture</span>
            </h2>
            <p className="text-xs font-mono text-silver-muted tracking-wider max-w-xs">
              Distinguishing practical engineering experience from active technical explorations.
            </p>
          </div>
        </div>

        {/* Subsection 1: Core Technologies Worked With (Practical Implementation) */}
        <div className="mb-4">
          <div className="text-xs font-mono text-silver-muted uppercase tracking-widest mb-4 flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-gold" />
            <span>PRACTICAL IMPLEMENTATION &amp; TOOLING</span>
          </div>
          <div ref={practicalRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {technicalSkills.practical.map((group, idx) => {
              const Icon = PRACTICAL_ICONS[idx % PRACTICAL_ICONS.length] || Code;
              return (
                <div
                  key={group.group}
                  className="skill-panel tunnel-panel tunnel-panel-hover p-5 rounded-2xl flex flex-col justify-between"
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-silver/10">
                      <div className="flex items-center space-x-2">
                        <div className="w-7 h-7 rounded-lg bg-graphite-deep border border-silver/15 flex items-center justify-center text-gold">
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <h3 className="text-xs font-mono uppercase tracking-wider text-softwhite font-medium">
                          {group.group}
                        </h3>
                      </div>
                      <span className="text-[10px] font-mono text-silver-muted/50">0{idx + 1}</span>
                    </div>

                    {/* Skill Tags */}
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-md border border-silver/10 bg-graphite-deep/60 hover:border-gold/35 hover:text-softwhite text-xs font-mono text-silver-light transition-all duration-200 cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 mt-4 border-t border-silver/5 flex items-center justify-between text-[10px] font-mono text-silver-muted/60">
                    <span>PRACTICAL WORK</span>
                    <span className="text-gold/80">HANDS-ON</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Subsection 2: Active Explorations & Emerging Interests */}
        <div ref={exploringRef} className="tunnel-panel p-6 rounded-2xl mb-6 border-l-2 border-l-gold">
          <div className="flex items-center space-x-2 text-xs font-mono text-gold uppercase tracking-wider mb-3">
            <Sparkles className="w-4 h-4 flex-shrink-0" />
            <span>ACTIVE TECHNICAL EXPLORATIONS</span>
          </div>
          <p className="text-xs sm:text-sm text-softwhite-muted font-sans font-light mb-4">
            Technologies and concepts currently being explored through hands-on experimentation, prototypes, and applied learning.
          </p>
          <div className="flex flex-wrap gap-2">
            {technicalSkills.exploring.items.map((item) => (
              <span
                key={item}
                className="px-3 py-1.5 rounded-lg border border-gold/25 bg-graphite-deep/80 hover:border-gold/50 text-xs font-mono text-gold-shimmer transition-colors"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Subsection 3: Academic Computer Science Foundations */}
        {technicalSkills.coursework && (
          <div ref={cwRef} className="tunnel-panel p-6 rounded-2xl">
            <div className="flex items-center space-x-2.5 mb-3 text-xs font-mono text-silver-light uppercase tracking-wider">
              <BookOpen className="w-4 h-4 flex-shrink-0 text-gold" />
              <span>ACADEMIC COMPUTER SCIENCE FOUNDATIONS</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {technicalSkills.coursework.items.map((subject) => (
                <span
                  key={subject}
                  className="px-3.5 py-1.5 rounded-lg border border-silver/15 bg-graphite-deep/80 text-xs font-mono text-silver-light"
                >
                  {subject}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
