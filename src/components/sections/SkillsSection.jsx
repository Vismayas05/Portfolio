import React from 'react';
import { technicalSkills } from '../../data/portfolioData';
import { Code2, Layout, Server, Database, Sparkles, BookOpen, Users } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const PRACTICAL_ICONS = [Code2, Layout, Server, Database];

export default function SkillsSection() {
  const headerRef = useScrollReveal({ y: 24, duration: 0.7 });
  const practicalRef = useScrollReveal({ selector: '.skill-panel', y: 24, stagger: 0.08, start: 'top 85%' });
  const exploringRef = useScrollReveal({ y: 22, duration: 0.75, start: 'top 85%' });
  const cwRef = useScrollReveal({ selector: '.extra-skill-panel', y: 20, stagger: 0.1, start: 'top 88%' });

  return (
    <section
      id="skills"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 py-28"
    >
      <div className="max-w-6xl w-full mx-auto">
        {/* Section Header */}
        <div ref={headerRef}>
          <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full border border-sage/20 bg-pond-deep/65 backdrop-blur-md mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span className="text-[11px] font-mono tracking-widest text-gold-light uppercase">
              03 // SKILLS
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 border-b border-sage/15 pb-6">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-medium text-softwhite tracking-tight">
              Technical <span className="italic text-gold-light">Skills</span>
            </h2>
            <p className="text-xs font-mono text-sage-muted tracking-wider max-w-xs">
              Full-stack engineering, generative AI tooling, and core computer science coursework.
            </p>
          </div>
        </div>

        {/* Core Technical Categories */}
        <div ref={practicalRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          {technicalSkills.practical.map((group, idx) => {
            const Icon = PRACTICAL_ICONS[idx % PRACTICAL_ICONS.length] || Layout;
            return (
              <div
                key={group.group}
                className="skill-panel pond-panel pond-panel-hover p-5 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-sage/15">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-7 h-7 rounded-lg bg-pond-abyss/75 border border-sage/20 flex items-center justify-center text-gold-light">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <h3 className="text-xs font-mono uppercase tracking-wider text-softwhite-pure font-medium">
                        {group.group}
                      </h3>
                    </div>
                    <span className="text-[10px] font-mono text-sage-muted/60">0{idx + 1}</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md border border-sage/15 bg-pond-abyss/60 hover:border-gold/55 hover:text-softwhite-pure text-xs font-mono text-sage-light transition-colors duration-200 cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* AI & Generative AI */}
        <div ref={exploringRef} className="pond-panel p-6 rounded-2xl mb-6 border-l-2 border-l-gold">
          <div className="flex items-center space-x-2 text-xs font-mono text-gold-light uppercase tracking-wider mb-3">
            <Sparkles className="w-4 h-4 flex-shrink-0" />
            <span>{technicalSkills.exploring.group}</span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {technicalSkills.exploring.items.map((item) => (
              <span
                key={item}
                className="px-3 py-1.5 rounded-lg border border-gold/30 bg-pond-abyss/70 hover:border-gold/70 text-xs font-mono text-softwhite transition-colors"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Relevant Coursework + Core Competencies */}
        <div ref={cwRef} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {technicalSkills.coursework && (
            <div className="extra-skill-panel pond-panel p-6 rounded-2xl">
              <div className="flex items-center space-x-2.5 mb-3 text-xs font-mono text-sage-light uppercase tracking-wider">
                <BookOpen className="w-4 h-4 flex-shrink-0 text-gold-light" />
                <span>{technicalSkills.coursework.group}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {technicalSkills.coursework.items.map((subject) => (
                  <span
                    key={subject}
                    className="px-3 py-1.5 rounded-lg border border-sage/15 bg-pond-abyss/65 text-xs font-mono text-sage-light"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          )}

          {technicalSkills.softSkills && (
            <div className="extra-skill-panel pond-panel p-6 rounded-2xl">
              <div className="flex items-center space-x-2.5 mb-3 text-xs font-mono text-sage-light uppercase tracking-wider">
                <Users className="w-4 h-4 flex-shrink-0 text-gold-light" />
                <span>{technicalSkills.softSkills.group}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {technicalSkills.softSkills.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg border border-sage/15 bg-pond-abyss/65 text-xs font-mono text-sage-light"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
