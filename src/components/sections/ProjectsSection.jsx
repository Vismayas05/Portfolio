import React, { useState } from 'react';
import { projects } from '../../data/portfolioData';
import { ExternalLink, Github, ChevronRight, Layers, Info, CheckCircle2 } from 'lucide-react';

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
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-silver/10 pb-6 gap-4">
          <div>
            <div className="inline-flex items-center space-x-2.5 px-3 py-1 rounded-full border border-silver/20 bg-graphite-card/60 backdrop-blur-md mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              <span className="text-[11px] font-mono tracking-widest text-silver-light uppercase">
                DESTINATION 03 // ARCHITECTURAL SHOWCASE
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-sans font-light text-softwhite tracking-tight">
              Featured <span className="font-serif italic text-silver-gold">Engineering Works</span>
            </h2>
          </div>

          <p className="text-xs font-mono text-silver-muted max-w-sm tracking-wider">
            Curated software systems developed with verified technologies, clean architecture, and real repositories.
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
                className={`px-5 py-3 rounded-xl text-xs font-mono tracking-wider transition-all duration-300 flex items-center space-x-3 border focus:outline-none focus-visible:ring-1 focus-visible:ring-gold ${
                  isActive
                    ? 'border-gold bg-gold/15 text-gold-shimmer shadow-lg shadow-black/50'
                    : 'border-silver/15 bg-graphite-deep/60 hover:border-silver/30 text-silver-muted hover:text-softwhite'
                }`}
              >
                <span className="text-gold font-bold">{project.number}</span>
                <span className="font-medium text-sm text-softwhite">{project.title}</span>
                <span className="text-[10px] text-silver-muted font-mono">• {project.type}</span>
              </button>
            );
          })}
        </div>

        {/* Active Project In-Depth Showcase Frame */}
        <div className="tunnel-panel rounded-2xl p-6 sm:p-8 md:p-10 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Project Details */}
            <div className="lg:col-span-7 space-y-6">
              {/* Category & Status */}
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                <span className="text-gold px-3 py-1 rounded-full border border-gold/30 bg-graphite-deep">
                  {activeProject.category}
                </span>
                <span className="text-silver-muted">
                  {activeProject.type}
                </span>
              </div>

              {/* Title & Tagline */}
              <div>
                <h3 className="text-3xl sm:text-4xl font-medium text-softwhite-pure mb-1">
                  {activeProject.title}
                </h3>
                {activeProject.fullTitle && activeProject.fullTitle !== activeProject.title && (
                  <div className="text-xs font-mono text-silver-muted mb-2">
                    {activeProject.fullTitle}
                  </div>
                )}
                <p className="text-sm font-mono text-silver-light">
                  {activeProject.tagline}
                </p>
              </div>

              {/* Description */}
              <p className="text-sm sm:text-base text-softwhite-muted font-sans font-light leading-relaxed">
                {activeProject.description}
              </p>

              {/* Scope & Contribution Notice (if applicable) */}
              {activeProject.contribution && (
                <div className="p-3.5 rounded-xl border border-silver/10 bg-graphite-deep/50 text-xs font-sans text-silver-light leading-relaxed">
                  <span className="text-gold font-mono uppercase tracking-wider block mb-0.5">
                    SCOPE OF RESPONSIBILITY:
                  </span>
                  {activeProject.contribution}
                </div>
              )}

              {/* Architecture & Note */}
              {activeProject.architectureNote && (
                <div className="flex items-start space-x-2.5 p-3 rounded-lg border border-silver/10 bg-graphite-deep/40 text-xs font-mono text-silver-muted">
                  <Info className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                  <span>{activeProject.architectureNote}</span>
                </div>
              )}

              {/* Key Capabilities */}
              <div>
                <div className="text-xs font-mono text-silver-muted uppercase tracking-wider mb-2.5">
                  KEY ARCHITECTURAL FEATURES:
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans text-silver-light">
                  {activeProject.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold flex-shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Pills */}
              <div className="pt-2">
                <div className="text-xs font-mono text-silver-muted uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                  <Layers className="w-3.5 h-3.5 text-gold" />
                  <span>TECHNOLOGIES EMPLOYED:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md border border-silver/15 bg-graphite-surface text-xs font-mono text-silver-light"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Authentic Action Links */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-silver/10">
                {activeProject.liveUrl ? (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-6 py-3 rounded-full border border-gold/70 bg-gold/15 hover:bg-gold/25 text-gold-shimmer hover:text-softwhite-pure text-xs font-mono tracking-wider transition-all shadow-md"
                  >
                    <span>LAUNCH LIVE APPLICATION</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <div className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-full border border-silver/15 bg-graphite-deep/40 text-silver-muted text-xs font-mono">
                    <Info className="w-3.5 h-3.5 text-silver-muted" />
                    <span>Academic prototype repository (No public deployment)</span>
                  </div>
                )}

                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-5 py-3 rounded-full border border-silver/20 hover:border-silver/40 bg-graphite-deep/70 hover:bg-graphite-surface text-silver-light hover:text-softwhite text-xs font-mono tracking-wider transition-all"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>INSPECT SOURCE CODE</span>
                  </a>
                )}
              </div>
            </div>

            {/* Right Column: Architectural UI Preview Frame */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full rounded-2xl border border-silver/15 bg-graphite-deep/80 p-3 overflow-hidden shadow-2xl">
                {/* Minimal Header with Terminal Controls */}
                <div className="flex items-center justify-between pb-2.5 px-2 border-b border-silver/10 text-[10px] font-mono text-silver-muted">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-graphite-border border border-silver/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-graphite-border border border-silver/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-graphite-border border border-silver/20" />
                  </div>
                  <span className="text-gold/90">{activeProject.id.toUpperCase()} // INTERFACE</span>
                </div>

                {/* SVG Visual Preview with Fallback */}
                <div className="relative aspect-[16/10] w-full mt-2.5 rounded-lg overflow-hidden bg-graphite-abyss border border-silver/10 flex items-center justify-center">
                  <img
                    src={activeProject.previewSvg}
                    alt={`${activeProject.title} Architectural Schematic`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>

                <div className="pt-3 px-2 flex items-center justify-between text-[10px] font-mono text-silver-muted">
                  <span>ENVIRONMENT: PRODUCTION</span>
                  <span className="text-gold">VERIFIED DEPLOYMENT</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
