import React from 'react';
import { technicalSkills } from '../../data/portfolioData';
import { Code, Layout, Server, Database, Brain, Wrench, BookOpen } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const ICONS = {
  languages: Code,
  frontend: Layout,
  backend: Server,
  databases: Database,
  aiMl: Brain,
  tools: Wrench,
  coursework: BookOpen,
};

const CATEGORIES = ['languages', 'frontend', 'backend', 'databases', 'aiMl', 'tools'];

export default function SkillsSection() {
  const headerRef = useScrollReveal({ y: 24, duration: 0.7 });
  const gridRef = useScrollReveal({ selector: '.skill-panel', y: 28, stagger: 0.08, start: 'top 85%' });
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
              Technologies and disciplines applied across full-stack engineering and AI workflows.
            </p>
          </div>
        </div>

        {/* 6 Capability Panels */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
          {CATEGORIES.map((key, idx) => {
            const data = technicalSkills[key];
            const Icon = ICONS[key] || Code;
            return (
              <div
                key={key}
                className="skill-panel tunnel-panel tunnel-panel-hover p-6 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  {/* Panel Header */}
                  <div className="flex items-center justify-between mb-5 pb-3 border-b border-silver/10">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-lg bg-graphite-deep border border-silver/15 flex items-center justify-center text-gold">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-xs font-mono uppercase tracking-wider text-softwhite font-medium">
                        {data.category}
                      </h3>
                    </div>
                    <span className="text-[10px] font-mono text-silver-muted/50">0{idx + 1}</span>
                  </div>

                  {/* Skill Tags */}
                  <div className="flex flex-wrap gap-2">
                    {data.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-lg border border-silver/10 bg-graphite-deep/60 hover:border-gold/35 hover:text-softwhite text-xs font-mono text-silver-light transition-all duration-200 cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-silver/5 flex items-center justify-between text-[10px] font-mono text-silver-muted/60">
                  <span>ACTIVE PROFICIENCY</span>
                  <span className="text-gold/70">VERIFIED</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Academic Coursework Sub-panel */}
        {technicalSkills.coursework && (
          <div ref={cwRef} className="tunnel-panel p-6 rounded-2xl">
            <div className="flex items-center space-x-2.5 mb-4 text-xs font-mono text-gold uppercase tracking-wider">
              <BookOpen className="w-4 h-4 flex-shrink-0" />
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
