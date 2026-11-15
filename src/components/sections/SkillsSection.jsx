import React, { useState } from 'react';
import { skillsData } from '../../data/portfolioData';
import SkillsConstellationCanvas from '../canvas/SkillsConstellationCanvas';
import { Sparkles, Code2, Cpu, Database, Wrench, Globe, Terminal, ArrowRight } from 'lucide-react';

export default function SkillsSection() {
  const [activeCategoryKey, setActiveCategoryKey] = useState('frontend');

  const categories = [
    { key: 'frontend', label: 'Frontend', icon: Globe },
    { key: 'backend', label: 'Backend', icon: Terminal },
    { key: 'languages', label: 'Languages', icon: Code2 },
    { key: 'databases', label: 'Databases', icon: Database },
    { key: 'aiConcepts', label: 'AI Concepts', icon: Cpu },
    { key: 'tools', label: 'Tools', icon: Wrench },
  ];

  const currentCategory = skillsData[activeCategoryKey] || skillsData.frontend;

  return (
    <section id="skills" className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20 z-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-gold/15 pb-8 gap-6">
          <div>
            <div className="inline-flex items-center space-x-2.5 px-3 py-1 rounded-full border border-gold/30 bg-espresso-dark/60 backdrop-blur-md mb-3">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span className="text-[11px] font-mono tracking-widest text-gold-light uppercase">
                SECTOR 04 // TECHNICAL CONSTELLATION
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-light text-ivory tracking-tight">
              Applied <span className="italic font-serif text-gold-gradient">Technical Matrix</span>
            </h2>
          </div>

          <p className="text-xs font-mono text-ivory-muted/70 max-w-md tracking-wider leading-relaxed">
            An authentic representation of core technologies and conceptual systems applied across engineering projects. Zero exaggerated metrics.
          </p>
        </div>

        {/* 3D Constellation Viewport & Interactive Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          {/* Left Column: 3D Constellation */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="w-full relative rounded-2xl border border-gold/25 bg-espresso-dark/50 backdrop-blur-md p-4 overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between text-[10px] font-mono text-gold/80 px-2 py-1 border-b border-gold/10">
                <span>3D STELLAR CONSTELLATION</span>
                <span>CLUSTER // {activeCategoryKey.toUpperCase()}</span>
              </div>

              <SkillsConstellationCanvas activeCategory={activeCategoryKey} />

              <div className="w-full text-center py-2 border-t border-gold/10 text-[11px] font-mono text-ivory-muted/70">
                Interconnected Nodes: React • Node.js • Spring Boot • Python • AI
              </div>
            </div>
          </div>

          {/* Right Column: Category Switcher & Verified Items */}
          <div className="lg:col-span-7 space-y-6">
            {/* Category Tabs */}
            <div role="tablist" aria-label="Skills categories" className="flex flex-wrap gap-2 pb-2">
              {categories.map((cat) => {
                const IconComponent = cat.icon;
                const isActive = activeCategoryKey === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategoryKey(cat.key)}
                    className={`px-4 py-2 rounded-xl text-xs font-mono tracking-wider transition-all duration-300 flex items-center space-x-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold ${
                      isActive
                        ? 'border border-gold bg-gold/20 text-gold-light shadow-md'
                        : 'border border-gold/15 bg-espresso/50 hover:bg-espresso-light/40 text-ivory-muted hover:text-ivory'
                    }`}
                  >
                    <IconComponent className="w-3.5 h-3.5" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Selected Category Detail Card */}
            <div className="editorial-card p-6 md:p-8 rounded-2xl border border-gold/30">
              <div className="flex items-center justify-between border-b border-gold/15 pb-4 mb-6">
                <div>
                  <div className="text-[10px] font-mono text-gold uppercase tracking-wider">
                    DISCIPLINE CLUSTER
                  </div>
                  <h3 className="text-xl md:text-2xl font-serif font-medium text-ivory-light">
                    {currentCategory.title}
                  </h3>
                </div>
                <div className="text-xs font-mono text-ivory-muted/60">
                  {currentCategory.items.length} CORE TECHNOLOGIES
                </div>
              </div>

              <p className="text-xs sm:text-sm text-ivory-muted leading-relaxed font-sans mb-6">
                {currentCategory.description}
              </p>

              {/* Technologies List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentCategory.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="p-3.5 rounded-xl border border-gold/15 bg-espresso-dark/40 hover:border-gold/40 transition-colors"
                  >
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                      <div className="text-sm font-mono font-medium text-ivory-light">
                        {tech.name}
                      </div>
                    </div>
                    <p className="text-[11px] text-ivory-muted/80 leading-normal font-sans pl-3.5">
                      {tech.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Global Competency Summary */}
        <div className="p-6 rounded-2xl border border-gold/15 bg-espresso/30 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-ivory-muted">
          <div className="flex items-center space-x-3">
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            <span className="text-ivory">SYSTEM INTEGRATION:</span>
            <span>Frontend • Backend Microservices • Relational/NoSQL Stores • AI Workflows</span>
          </div>
          <span className="text-gold/80">GROUNDED IN COMPUTER SCIENCE RIGOR</span>
        </div>
      </div>
    </section>
  );
}
