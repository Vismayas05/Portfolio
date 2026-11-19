import React, { useState } from 'react';
import { projects } from '../../data/portfolioData';
import { ExternalLink, Github, Sparkles, CheckCircle2, ChevronRight, Layers, Info } from 'lucide-react';

export default function ProjectsSection() {
  const [selectedProjectId, setSelectedProjectId] = useState('stockmate');
  const activeProject = projects.find((p) => p.id === selectedProjectId) || projects[0];

  return (
    <section
      id="projects"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 py-28"
    >
      <div className="max-w-6xl w-full mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-gold/15 pb-6 gap-4">
          <div>
            <div className="inline-flex items-center space-x-2.5 px-3 py-1 rounded-full border border-gold/30 bg-espresso-dark/60 backdrop-blur-md mb-3">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span className="text-[11px] font-mono tracking-widest text-gold uppercase">
                SECTION 03 // PROJECTS & SYSTEMS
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

        {/* Minimal Project Switcher Tabs */}
        <div role="tablist" aria-label="Projects list" className="flex flex-wrap gap-3 mb-10">
          {projects.map((project) => {
            const isActive = activeProject.id === project.id;
            return (
              <button
                key={project.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedProjectId(project.id)}
                className={`px-5 py-3 rounded-full text-xs font-mono tracking-wider transition-all duration-300 flex items-center space-x-3 border focus:outline-none focus-visible:ring-1 focus-visible:ring-gold ${
                  isActive
                    ? 'border-gold bg-gold/15 text-gold-light shadow-md'
                    : 'border-gold/20 bg-espresso/50 hover:bg-espresso-light/40 text-ivory-muted hover:text-ivory'
                }`}
              >
                <span className="text-gold font-bold">{project.number}</span>
                <span className="font-medium text-sm font-serif">{project.title}</span>
                <span className="text-[10px] text-bronze-light font-mono">• {project.type}</span>
              </button>
            );
          })}
        </div>

        {/* Active Project In-Depth Showcase */}
        <div className="editorial-card rounded-2xl border border-gold/30 p-6 sm:p-8 md:p-12 relative overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Project Narrative & Architectural Details */}
            <div className="lg:col-span-7 space-y-6">
              {/* Category & Type */}
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                <span className="text-gold px-3 py-1 rounded-full border border-gold/30 bg-espresso">
                  {activeProject.category}
                </span>
                <span className="text-bronze-light">
                  {activeProject.type}
                </span>
              </div>

              {/* Title & Tagline */}
              <div>
                <h3 className="text-3xl sm:text-4xl font-serif font-medium text-ivory-light mb-1">
                  {activeProject.title}
                </h3>
                {activeProject.fullTitle && activeProject.fullTitle !== activeProject.title && (
                  <div className="text-xs font-mono text-ivory-muted/70 mb-2">
                    {activeProject.fullTitle}
                  </div>
                )}
                <p className="text-sm font-mono text-gold-light/90">
                  {activeProject.tagline}
                </p>
              </div>

              {/* Description */}
              <p className="text-sm sm:text-base text-ivory-muted/90 font-sans font-light leading-relaxed">
                {activeProject.description}
              </p>

              {/* Contribution (if applicable) */}
              {activeProject.contribution && (
                <div className="p-3.5 rounded-xl border border-gold/20 bg-espresso-dark/50 text-xs font-sans text-ivory-muted leading-relaxed">
                  <span className="text-gold font-mono uppercase tracking-wider block mb-0.5">
                    PROJECT CONTRIBUTION:
                  </span>
                  {activeProject.contribution}
                </div>
              )}

              {/* Project Scope & Implemented Features */}
              <div className="space-y-2 pt-1">
                <div className="text-xs font-mono uppercase tracking-wider text-gold">
                  IMPLEMENTED FEATURES & SCOPE
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-ivory-muted/90 font-sans">
                  {activeProject.scopeAndFeatures.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technology Stack */}
              <div className="space-y-2 pt-1">
                <div className="text-xs font-mono uppercase tracking-wider text-gold">
                  TECHNOLOGY STACK
                </div>
                <div className="flex flex-wrap gap-2 text-xs font-mono">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-md border border-gold/25 bg-espresso text-ivory"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Architectural Note */}
              {activeProject.note && (
                <div className="flex items-start space-x-2 p-3 rounded-xl border border-gold/15 bg-espresso/30 text-[11px] font-mono text-ivory-muted/80">
                  <Info className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                  <span>{activeProject.note}</span>
                </div>
              )}

              {/* Real Verified Links & Action Buttons */}
              <div className="pt-3 flex flex-wrap items-center gap-4">
                {activeProject.links.live && (
                  <a
                    href={activeProject.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-6 py-3 rounded-full border border-gold bg-gold/20 hover:bg-gold/30 text-gold-light transition-all text-xs font-mono tracking-wider shadow-md focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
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
                    className="inline-flex items-center space-x-2 px-6 py-3 rounded-full border border-gold/40 bg-espresso hover:bg-gold/15 text-ivory hover:text-gold-light transition-all text-xs font-mono tracking-wider focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                  >
                    <Github className="w-4 h-4 text-gold" />
                    <span>GITHUB REPOSITORY</span>
                    <ExternalLink className="w-3.5 h-3.5 text-gold/80" />
                  </a>
                )}
              </div>
            </div>

            {/* Right Column: Realistic Application Viewport Mockup */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="w-full relative rounded-2xl border border-gold/30 bg-espresso-abyss/90 backdrop-blur-md p-3 overflow-hidden shadow-2xl">
                {/* Window Bar Header */}
                <div className="flex items-center justify-between text-[10px] font-mono text-gold/80 px-2 py-1.5 border-b border-gold/10 mb-2">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-gold/50" />
                    <span className="w-2 h-2 rounded-full bg-bronze/50" />
                    <span className="w-2 h-2 rounded-full bg-espresso-light" />
                  </div>
                  <span>{activeProject.title} // VIEWPORT</span>
                </div>

                {/* Screenshot Display with Graceful SVG Fallback */}
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-espresso-deep border border-gold/15 flex items-center justify-center">
                  <img
                    src={`/projects/${activeProject.id}.png`}
                    alt={`${activeProject.title} Interface Preview`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = `/projects/${activeProject.id}.svg`;
                    }}
                  />
                </div>

                <div className="w-full text-center pt-2.5 text-[10px] font-mono text-ivory-muted/60">
                  {activeProject.title} • {activeProject.category}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
