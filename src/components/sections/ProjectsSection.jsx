import React, { useState } from 'react';
import { projects } from '../../data/portfolioData';
import { ExternalLink, Github, Sparkles, CheckCircle2, ChevronRight, Layers } from 'lucide-react';

export default function ProjectsSection() {
  const [selectedProjectId, setSelectedProjectId] = useState('stockmate');
  const activeProject = projects.find((p) => p.id === selectedProjectId) || projects[0];

  return (
    <section
      id="projects"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 py-28"
    >
      <div className="max-w-6xl w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-gold/15 pb-6 gap-4">
          <div>
            <div className="inline-flex items-center space-x-2.5 px-3 py-1 rounded-full border border-gold/30 bg-espresso-dark/60 backdrop-blur-md mb-3">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span className="text-[11px] font-mono tracking-widest text-gold uppercase">
                SECTION 03 // PROJECTS & ARCHITECTURE
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-light text-ivory tracking-tight">
              Featured <span className="italic font-serif text-gold-gradient">Software Projects</span>
            </h2>
          </div>

          <p className="text-xs font-mono text-ivory-muted/70 max-w-sm tracking-wider">
            Real software systems engineered with verified technologies, clean architecture, and working deployments.
          </p>
        </div>

        {/* Minimal Project Switcher */}
        <div role="tablist" aria-label="Projects list" className="flex flex-wrap gap-3 mb-10">
          {projects.map((project, idx) => {
            const isActive = activeProject.id === project.id;
            return (
              <button
                key={project.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedProjectId(project.id)}
                className={`px-5 py-3 rounded-full text-xs font-mono tracking-wider transition-all duration-300 flex items-center space-x-3 border ${
                  isActive
                    ? 'border-gold bg-gold/15 text-gold-light shadow-md'
                    : 'border-gold/20 bg-espresso/50 hover:bg-espresso-light/40 text-ivory-muted hover:text-ivory'
                }`}
              >
                <span className="text-gold font-bold">0{idx + 1}</span>
                <span className="font-medium text-sm font-serif">{project.title}</span>
                <span className="text-[10px] text-bronze-light font-mono">• {project.category}</span>
              </button>
            );
          })}
        </div>

        {/* Active Project In-Depth Showcase */}
        <div className="editorial-card rounded-2xl border border-gold/30 p-8 md:p-12 relative overflow-hidden shadow-2xl">
          <div className="max-w-3xl space-y-6">
            {/* Project Category & Status */}
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
              <span className="text-gold px-3 py-1 rounded-full border border-gold/30 bg-espresso">
                {activeProject.category}
              </span>
              <span className="text-bronze-light">
                {activeProject.status}
              </span>
            </div>

            {/* Title & Tagline */}
            <div>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-ivory-light mb-2">
                {activeProject.title}
              </h3>
              <p className="text-sm sm:text-base font-mono text-gold-light/90">
                {activeProject.tagline}
              </p>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-ivory-muted/90 font-sans font-light leading-relaxed">
              {activeProject.description}
            </p>

            {/* My Actual Contribution */}
            <div className="p-4 rounded-xl border border-gold/20 bg-espresso-dark/50 text-xs font-sans text-ivory-muted leading-relaxed">
              <span className="text-gold font-mono uppercase tracking-wider block mb-1">
                MY ACTUAL CONTRIBUTION:
              </span>
              {activeProject.contribution}
            </div>

            {/* Key Features Scope */}
            <div className="space-y-2 pt-2">
              <div className="text-xs font-mono uppercase tracking-wider text-gold">
                KEY FEATURES & SCOPE
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-ivory-muted/90 font-sans">
                {activeProject.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technology Stack */}
            <div className="space-y-2 pt-2">
              <div className="text-xs font-mono uppercase tracking-wider text-gold">
                TECHNOLOGY STACK
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-mono">
                {Object.entries(activeProject.tech).flatMap(([category, items]) =>
                  items.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-md border border-gold/25 bg-espresso text-ivory"
                    >
                      {t}
                    </span>
                  ))
                )}
              </div>
            </div>

            {/* Real Links & Verified Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              {activeProject.links.live && (
                <a
                  href={activeProject.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-6 py-3 rounded-full border border-gold bg-gold/20 hover:bg-gold/30 text-gold-light transition-all text-xs font-mono tracking-wider shadow-md"
                >
                  <span>LIVE DEMO</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              {activeProject.links.github && (
                <a
                  href={activeProject.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-6 py-3 rounded-full border border-gold/40 bg-espresso hover:bg-gold/15 text-ivory hover:text-gold-light transition-all text-xs font-mono tracking-wider"
                >
                  <Github className="w-4 h-4 text-gold" />
                  <span>GITHUB REPOSITORY</span>
                  <ExternalLink className="w-3.5 h-3.5 text-gold/80" />
                </a>
              )}

              {!activeProject.links.live && !activeProject.links.github && (
                <div className="text-xs font-mono text-ivory-muted/70 px-4 py-2 rounded-full border border-gold/15 bg-espresso/30">
                  <span>[ TWO-PERSON COLLEGE PROJECT // SOURCE & DEPLOYMENT IN STAGING ]</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
