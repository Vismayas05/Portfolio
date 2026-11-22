import React, { useState } from 'react';
import { projects } from '../../data/portfolioData';
import { ExternalLink, Github, Layers, Info, CheckCircle2 } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function ProjectsSection() {
  const [selectedId, setSelectedId] = useState('stockmate');
  const active = projects.find((p) => p.id === selectedId) || projects[0];

  const headerRef = useScrollReveal({ y: 24, duration: 0.7 });
  const tabsRef = useScrollReveal({ selector: 'button', y: 16, stagger: 0.08, start: 'top 85%' });
  const cardRef = useScrollReveal({ y: 32, duration: 0.8, start: 'top 82%' });

  return (
    <section
      id="projects"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 py-28"
    >
      <div className="max-w-6xl w-full mx-auto">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-silver/10 pb-6 gap-4"
        >
          <div>
            <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full border border-silver/20 bg-graphite-card/60 backdrop-blur-md mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              <span className="text-[11px] font-mono tracking-widest text-silver-light uppercase">
                03 // ENGINEERING WORKS
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-sans font-light text-softwhite tracking-tight">
              Featured <span className="font-normal text-silver-gold">Projects</span>
            </h2>
          </div>
          <p className="text-xs font-mono text-silver-muted max-w-xs tracking-wider">
            Real software built with verified technologies, working deployments, and authentic repositories.
          </p>
        </div>

        {/* Project Selector Tabs */}
        <div ref={tabsRef} role="tablist" aria-label="Projects list" className="flex flex-wrap gap-3 mb-10">
          {projects.map((p) => {
            const isActive = active.id === p.id;
            return (
              <button
                key={p.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedId(p.id)}
                className={`px-5 py-3 rounded-xl text-xs font-mono tracking-wider transition-all duration-300 flex items-center space-x-3 border focus:outline-none focus-visible:ring-1 focus-visible:ring-gold ${
                  isActive
                    ? 'border-gold bg-gold/15 text-gold-shimmer shadow-lg shadow-black/50'
                    : 'border-silver/15 bg-graphite-deep/60 hover:border-silver/30 text-silver-muted hover:text-softwhite'
                }`}
              >
                <span className="text-gold font-bold">{p.number}</span>
                <span className="font-medium text-sm text-softwhite">{p.title}</span>
                <span className="text-[10px] text-silver-muted hidden sm:inline">• {p.type}</span>
              </button>
            );
          })}
        </div>

        {/* Active Project Panel */}
        <div ref={cardRef} className="tunnel-panel rounded-2xl p-6 sm:p-8 md:p-10 relative overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Project Details */}
            <div className="lg:col-span-7 space-y-5">
              {/* Category Badge */}
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                <span className="text-gold px-3 py-1 rounded-full border border-gold/30 bg-graphite-deep">
                  {active.category}
                </span>
                <span className="text-silver-muted">{active.type}</span>
              </div>

              {/* Title & Tagline */}
              <div>
                <h3 className="text-3xl sm:text-4xl font-semibold text-softwhite-pure mb-1">
                  {active.title}
                </h3>
                {active.fullTitle && active.fullTitle !== active.title && (
                  <div className="text-xs font-mono text-silver-muted mb-2">{active.fullTitle}</div>
                )}
                <p className="text-sm font-mono text-silver-light">{active.tagline}</p>
              </div>

              {/* Description */}
              <p className="text-sm sm:text-base text-softwhite-muted font-sans font-light leading-relaxed">
                {active.description}
              </p>

              {/* Contribution Scope */}
              {active.contribution && (
                <div className="p-3.5 rounded-xl border border-silver/10 bg-graphite-deep/50 text-xs font-sans text-silver-light leading-relaxed">
                  <span className="text-gold font-mono uppercase tracking-wider block mb-1">
                    SCOPE OF RESPONSIBILITY:
                  </span>
                  {active.contribution}
                </div>
              )}

              {/* Architecture Note */}
              {active.note && (
                <div className="flex items-start space-x-2.5 p-3 rounded-lg border border-silver/10 bg-graphite-deep/40 text-xs font-mono text-silver-muted">
                  <Info className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                  <span>{active.note}</span>
                </div>
              )}

              {/* Key Features */}
              <div>
                <div className="text-xs font-mono text-silver-muted uppercase tracking-wider mb-2.5">
                  KEY FEATURES:
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans text-silver-light">
                  {active.highlights.map((h, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold flex-shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <div className="text-xs font-mono text-silver-muted uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                  <Layers className="w-3.5 h-3.5 text-gold" />
                  <span>TECHNOLOGIES EMPLOYED:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {active.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md border border-silver/15 bg-graphite-surface text-xs font-mono text-silver-light"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Links */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-silver/10">
                {active.liveUrl ? (
                  <a
                    href={active.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-6 py-3 rounded-full border border-gold/70 bg-gold/15 hover:bg-gold/25 text-gold-shimmer hover:text-softwhite-pure text-xs font-mono tracking-wider transition-all shadow-md active:scale-95"
                  >
                    <span>LAUNCH LIVE APPLICATION</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <div className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-full border border-silver/15 bg-graphite-deep/40 text-silver-muted text-xs font-mono">
                    <Info className="w-3.5 h-3.5" />
                    <span>Academic Prototype (Staging / Repository Only)</span>
                  </div>
                )}

                {active.githubUrl && (
                  <a
                    href={active.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-5 py-3 rounded-full border border-silver/20 hover:border-silver/40 bg-graphite-deep/70 hover:bg-graphite-surface text-silver-light hover:text-softwhite text-xs font-mono tracking-wider transition-all active:scale-95"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>INSPECT SOURCE CODE</span>
                  </a>
                )}
              </div>
            </div>

            {/* Right: UI Preview Frame */}
            <div className="lg:col-span-5">
              <div className="relative w-full rounded-2xl border border-silver/15 bg-graphite-deep/80 p-3 shadow-2xl">
                {/* Terminal Titlebar */}
                <div className="flex items-center justify-between pb-2.5 px-2 border-b border-silver/10 text-[10px] font-mono text-silver-muted">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-graphite-border border border-silver/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-graphite-border border border-silver/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-graphite-border border border-silver/20" />
                  </div>
                  <span className="text-gold/85">{active.id.toUpperCase()} // INTERFACE</span>
                </div>

                {/* SVG Visual Preview with Fallback */}
                <div className="relative aspect-[16/10] w-full mt-2.5 rounded-lg overflow-hidden bg-graphite-abyss border border-silver/10 flex items-center justify-center">
                  <img
                    src={active.previewSvg}
                    alt={`${active.title} Architectural Schematic`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  {/* Fallback label */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none">
                    <span className="text-[10px] font-mono text-silver-muted/60 tracking-widest uppercase">
                      {active.title}
                    </span>
                    <span className="text-[9px] font-mono text-silver-muted/40 mt-1">{active.type}</span>
                  </div>
                </div>

                <div className="pt-3 px-2 flex items-center justify-between text-[10px] font-mono text-silver-muted">
                  <span>ENVIRONMENT: PRODUCTION</span>
                  <span className={active.liveUrl ? 'text-gold' : 'text-silver-muted'}>
                    {active.liveUrl ? '● LIVE DEPLOYED' : '○ REPOSITORY ACTIVE'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
