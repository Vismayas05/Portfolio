import React from 'react';
import { technicalSkills } from '../../data/portfolioData';
import { Code, Layout, Server, Database, Brain, Wrench, BookOpen } from 'lucide-react';

const CATEGORY_ICONS = {
  languages: Code,
  frontend: Layout,
  backend: Server,
  databases: Database,
  aiMl: Brain,
  tools: Wrench,
  coursework: BookOpen,
};

export default function SkillsSection() {
  const skillCategories = [
    { key: 'languages', data: technicalSkills.languages },
    { key: 'frontend', data: technicalSkills.frontend },
    { key: 'backend', data: technicalSkills.backend },
    { key: 'databases', data: technicalSkills.databases },
    { key: 'aiMl', data: technicalSkills.aiMl },
    { key: 'tools', data: technicalSkills.tools },
  ];

  return (
    <section
      id="skills"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 py-28"
    >
      <div className="max-w-6xl w-full mx-auto">
        {/* Section Header */}
        <div className="inline-flex items-center space-x-2.5 px-3 py-1 rounded-full border border-silver/20 bg-graphite-card/60 backdrop-blur-md mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
          <span className="text-[11px] font-mono tracking-widest text-silver-light uppercase">
            DESTINATION 02 // TECHNICAL CAPABILITIES
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-sans font-light text-softwhite tracking-tight">
              Technical <span className="font-serif italic text-silver-gold">Architecture</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-softwhite-muted font-sans font-light max-w-xl">
              Clean structured technologies and engineering disciplines applied across full-stack systems and machine learning workflows.
            </p>
          </div>
          <div className="mt-4 md:mt-0 text-xs font-mono text-silver-muted tracking-wider">
            FOUNDATIONS & MODERN TOOLCHAINS
          </div>
        </div>

        {/* 6 Structured Architectural Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map(({ key, data }) => {
            const Icon = CATEGORY_ICONS[key] || Code;
            return (
              <div
                key={key}
                className="tunnel-panel tunnel-panel-hover p-6 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5 pb-3 border-b border-silver/10">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-lg bg-graphite-deep border border-silver/15 flex items-center justify-center text-gold">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-mono uppercase tracking-wider text-softwhite font-medium">
                        {data.category}
                      </h3>
                    </div>
                    <span className="text-[10px] font-mono text-silver-muted/60">
                      0{skillCategories.findIndex((c) => c.key === key) + 1}
                    </span>
                  </div>

                  {/* Skills Grid */}
                  <div className="flex flex-wrap gap-2">
                    {data.items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center px-3 py-1.5 rounded-lg border border-silver/10 bg-graphite-deep/60 hover:border-gold/40 hover:text-softwhite text-xs font-mono text-silver-light transition-all"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-silver/5 flex items-center justify-between text-[10px] font-mono text-silver-muted/70">
                  <span>VERIFIED PROFICIENCY</span>
                  <span className="text-gold/80">ACTIVE</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Core Computer Science Foundations Sub-panel */}
        {technicalSkills.coursework && (
          <div className="mt-8 tunnel-panel p-6 rounded-2xl">
            <div className="flex items-center space-x-2.5 mb-4 text-xs font-mono text-gold uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              <span>CORE ACADEMIC COMPUTER SCIENCE FOUNDATIONS</span>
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
