import React, { useState } from 'react';
import { featuredProjects } from '../../data/portfolioData';
import Project3DPreview from '../canvas/Project3DPreview';
import { ExternalLink, Github, Sparkles, Orbit, CheckCircle2, ChevronRight, Info } from 'lucide-react';

export default function ProjectsSection() {
  const [hoveredProjectId, setHoveredProjectId] = useState(null);
  const [activeTabId, setActiveTabId] = useState('stockmate');
  const [demoNotice, setDemoNotice] = useState(null);

  const activeProject = featuredProjects.find((p) => p.id === activeTabId) || featuredProjects[0];

  const handleDemoClick = (e, project) => {
    e.preventDefault();
    setDemoNotice(`Live deployment for ${project.title} is queued in staging. Explore full architectural code in the GitHub repository.`);
    setTimeout(() => {
      setDemoNotice(null);
    }, 5000);
  };

  return (
    <section id="projects" className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20 z-10 bg-espresso-deep/40">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-gold/15 pb-8 gap-6">
          <div>
            <div className="inline-flex items-center space-x-2.5 px-3 py-1 rounded-full border border-gold/30 bg-espresso-dark/60 backdrop-blur-md mb-3">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span className="text-[11px] font-mono tracking-widest text-gold-light uppercase">
                SECTOR 03 // FEATURED ARTIFACTS
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-light text-ivory tracking-tight">
              Selected <span className="italic font-serif text-gold-gradient">Engineering Works</span>
            </h2>
          </div>

          <p className="text-xs font-mono text-ivory-muted/70 max-w-md tracking-wider leading-relaxed">
            Architectural solutions built with verified technologies. Hover over artifacts to interact with their celestial coordinate geometry.
          </p>
        </div>

        {/* Project Selector Bar (Desktop & Mobile) */}
        <div role="tablist" aria-label="Projects list" className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10">
          {featuredProjects.map((project) => {
            const isActive = activeProject.id === project.id;
            return (
              <button
                key={project.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTabId(project.id)}
                className={`text-left p-4 rounded-xl border transition-all duration-300 flex items-center justify-between ${
                  isActive
                    ? 'border-gold/60 bg-espresso/90 shadow-lg shadow-black/40'
                    : 'border-gold/15 bg-espresso-dark/40 hover:border-gold/30 hover:bg-espresso-dark/70 text-ivory-muted'
                }`}
              >
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-gold">
                    {project.badge}
                  </div>
                  <div className={`text-base font-serif font-medium mt-0.5 ${isActive ? 'text-ivory-light' : 'text-ivory-muted'}`}>
                    {project.title}
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                  isActive ? 'border-gold text-gold rotate-90' : 'border-gold/20 text-ivory-muted/40'
                }`}>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Featured Project Hero Card */}
        <div
          className="editorial-card rounded-2xl border border-gold/30 p-6 sm:p-8 md:p-12 mb-16 relative overflow-hidden transition-all duration-500 shadow-2xl"
          onMouseEnter={() => setHoveredProjectId(activeProject.id)}
          onMouseLeave={() => setHoveredProjectId(null)}
        >
          {/* Subtle colored glow corner */}
          <div className={`absolute -top-24 -right-24 w-80 h-80 rounded-full bg-gradient-to-br ${activeProject.colorScheme} blur-3xl opacity-30 pointer-events-none`} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Project Narrative & Architectural Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-mono text-gold px-3 py-1 rounded-full border border-gold/30 bg-espresso">
                  {activeProject.badge}
                </span>
                <span className="text-xs font-mono text-bronze-light">
                  {activeProject.category}
                </span>
                <span className="text-xs font-mono text-ivory-muted/60">•</span>
                <span className="text-xs font-mono text-gold-light/90">
                  {activeProject.status}
                </span>
              </div>

              <div>
                <h3 className="text-3xl sm:text-4xl font-serif font-medium text-ivory-light mb-2">
                  {activeProject.title}
                </h3>
                <div className="text-sm font-mono text-gold/90 tracking-wide">
                  {activeProject.tagline}
                </div>
              </div>

              <p className="text-sm sm:text-base text-ivory-muted font-sans font-light leading-relaxed">
                {activeProject.description}
              </p>

              {/* Architectural Highlights */}
              <div className="space-y-2.5 pt-2">
                <div className="text-xs font-mono uppercase tracking-wider text-gold">
                  ARCHITECTURAL HIGHLIGHTS
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {activeProject.architecturalHighlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start space-x-2.5 text-xs text-ivory-muted/90 font-sans">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies Applied */}
              <div className="space-y-2 pt-2">
                <div className="text-xs font-mono uppercase tracking-wider text-gold">
                  TECHNOLOGIES UTILIZED
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeProject.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-3 py-1 rounded-md border border-gold/25 bg-espresso text-ivory"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Links */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <a
                  href={activeProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${activeProject.title} repository on GitHub (opens in a new tab)`}
                  className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full border border-gold/50 bg-espresso/90 hover:bg-gold/20 text-ivory hover:text-gold-light transition-all text-xs font-mono tracking-wider shadow-md focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                >
                  <Github className="w-4 h-4 text-gold" />
                  <span>VIEW REPOSITORY</span>
                  <ExternalLink className="w-3 h-3 text-gold/80" />
                </a>

                <button
                  type="button"
                  onClick={(e) => handleDemoClick(e, activeProject)}
                  className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full border border-gold/25 bg-espresso-dark/40 hover:bg-gold/10 text-ivory-muted hover:text-ivory transition-all text-xs font-mono tracking-wider focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                >
                  <Orbit className="w-4 h-4 text-gold" />
                  <span>LIVE DEMO // PREVIEW</span>
                </button>
              </div>

              {/* Graceful Inline Staging Toast */}
              {demoNotice && (
                <div className="p-3.5 rounded-xl border border-gold/30 bg-espresso/80 text-xs font-mono text-gold-light flex items-center space-x-2.5 animate-fadeIn">
                  <Info className="w-4 h-4 text-gold shrink-0" />
                  <span>{demoNotice}</span>
                </div>
              )}
            </div>

            {/* Right Column: 3D Interactive Project Celestial Artifact */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="w-full relative rounded-2xl border border-gold/25 bg-espresso-abyss/80 backdrop-blur-md p-4 overflow-hidden shadow-inner">
                <div className="flex items-center justify-between text-[10px] font-mono text-gold/80 px-2 py-1 border-b border-gold/10 mb-2">
                  <span>3D REAL-TIME OBSERVATORY</span>
                  <span>[ DRAG / HOVER TO ROTATE ]</span>
                </div>

                <Project3DPreview
                  visualType={activeProject.visualType}
                  isHovered={hoveredProjectId === activeProject.id}
                />

                <div className="w-full text-center py-2 border-t border-gold/10 text-[11px] font-mono text-ivory-muted/70">
                  Visual Model: {activeProject.title} Architecture Vault
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Grid View for All 3 Projects */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((p, idx) => (
            <div
              key={p.id}
              onClick={() => setActiveTabId(p.id)}
              className={`cursor-pointer editorial-card editorial-card-hover p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                activeProject.id === p.id ? 'border-gold bg-espresso/80' : 'border-gold/20 bg-espresso-dark/50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-[10px] font-mono text-gold mb-3">
                  <span>0{idx + 1} // ARTIFACT</span>
                  <span className="text-bronze-light">{p.category}</span>
                </div>
                <h4 className="text-xl font-serif font-medium text-ivory-light mb-1">
                  {p.title}
                </h4>
                <div className="text-xs font-mono text-gold/80 mb-3">
                  {p.tagline}
                </div>
                <p className="text-xs text-ivory-muted/80 leading-relaxed font-sans mb-4 line-clamp-3">
                  {p.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-gold/10 mb-4">
                  {p.tech.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-espresso border border-gold/15 text-ivory-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-gold pt-1">
                  <span>SELECT TO INSPECT 3D</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
