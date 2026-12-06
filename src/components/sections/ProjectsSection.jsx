import React, { useState } from 'react';
import { projects } from '../../data/portfolioData';
import { ExternalLink, Github, Layers, Info, CheckCircle2 } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { pondAudio } from '../../utils/pondAudioEngine';

export default function ProjectsSection() {
  const [selectedId, setSelectedId] = useState('stockmate');
  const active = projects.find((p) => p.id === selectedId) || projects[0];

  const headerRef = useScrollReveal({ y: 24, duration: 0.7 });
  const tabsRef = useScrollReveal({ selector: 'button', y: 16, stagger: 0.08, start: 'top 85%' });
  const cardRef = useScrollReveal({ y: 28, duration: 0.8, start: 'top 82%' });

  return (
    <section
      id="projects"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 py-28"
    >
      <div className="max-w-6xl w-full mx-auto">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-aqua/15 pb-6 gap-4"
        >
          <div>
            <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full border border-aqua/25 bg-sapphire-deep/55 backdrop-blur-md mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-guppy" />
              <span className="text-[11px] font-mono tracking-widest text-aqua-crystal uppercase">
                04 // FEATURED PROJECTS
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-sans font-light text-softwhite tracking-tight">
              Selected <span className="font-semibold text-aqua-crystal">Projects</span>
            </h2>
          </div>
          <p className="text-xs font-mono text-silver-muted max-w-xs tracking-wider">
            Practical software systems built with full-stack architectures and AI workflows.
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
                onClick={() => {
                  setSelectedId(p.id);
                  pondAudio.playRippleChime();
                }}
                className={`px-5 py-3 rounded-xl text-xs font-mono tracking-wider transition-all duration-300 flex items-center space-x-3 border focus:outline-none focus-visible:ring-1 focus-visible:ring-aqua ${
                  isActive
                    ? 'border-guppy/80 bg-sapphire-base/80 text-softwhite-pure shadow-lg shadow-sapphire-abyss/60'
                    : 'border-aqua/15 bg-sapphire-deep/50 hover:border-aqua/40 text-silver-muted hover:text-softwhite'
                }`}
              >
                <span className={isActive ? 'text-guppy-light font-bold' : 'text-aqua font-bold'}>
                  {p.number}
                </span>
                <span className="font-medium text-sm text-softwhite">{p.title}</span>
                <span className="text-[10px] text-silver-muted hidden sm:inline">• {p.category}</span>
              </button>
            );
          })}
        </div>

        {/* Active Project Card */}
        <div ref={cardRef} className="pond-panel rounded-2xl p-6 sm:p-8 md:p-10 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Project Details */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                <span className="text-aqua-crystal px-3 py-1 rounded-full border border-aqua/30 bg-sapphire-abyss/70">
                  {active.category}
                </span>
                <span className="text-silver-muted">{active.type}</span>
              </div>

              <div>
                <h3 className="text-3xl sm:text-4xl font-semibold text-softwhite-pure mb-1">
                  {active.title}
                </h3>
                {active.fullTitle && active.fullTitle !== active.title && (
                  <div className="text-xs font-mono text-silver-muted mb-2">{active.fullTitle}</div>
                )}
                <p className="text-sm font-mono text-turquoise-glow">{active.tagline}</p>
              </div>

              <p className="text-sm sm:text-base text-softwhite-dim font-sans font-light leading-relaxed">
                {active.description}
              </p>

              {active.contribution && (
                <div className="p-3.5 rounded-xl border border-aqua/15 bg-sapphire-abyss/55 text-xs font-sans text-silver-light leading-relaxed">
                  <span className="text-guppy-light font-mono uppercase tracking-wider block mb-1">
                    SCOPE OF RESPONSIBILITY
                  </span>
                  {active.contribution}
                </div>
              )}

              {active.note && (
                <div className="flex items-start space-x-2.5 p-3 rounded-lg border border-aqua/15 bg-sapphire-abyss/45 text-xs font-mono text-silver-muted">
                  <Info className="w-4 h-4 text-aqua flex-shrink-0 mt-0.5" />
                  <span>{active.note}</span>
                </div>
              )}

              <div>
                <div className="text-xs font-mono text-silver-muted uppercase tracking-wider mb-2.5">
                  CORE FUNCTIONALITY
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans text-silver-light">
                  {active.highlights.map((h, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-turquoise flex-shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-xs font-mono text-silver-muted uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                  <Layers className="w-3.5 h-3.5 text-aqua" />
                  <span>TECHNOLOGIES</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {active.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md border border-aqua/20 bg-sapphire-abyss/65 text-xs font-mono text-silver-light"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Links */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-aqua/15">
                {active.liveUrl && (
                  <a
                    href={active.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-6 py-3 rounded-full border border-guppy/70 bg-guppy/15 hover:bg-guppy/25 text-softwhite-pure text-xs font-mono tracking-wider transition-all active:scale-95"
                  >
                    <span>LIVE APPLICATION</span>
                    <ExternalLink className="w-3.5 h-3.5 text-guppy-light" />
                  </a>
                )}

                {active.githubUrl && (
                  <a
                    href={active.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-5 py-3 rounded-full border border-aqua/30 hover:border-aqua/65 bg-sapphire-abyss/65 hover:bg-sapphire-base/75 text-silver-light hover:text-softwhite-pure text-xs font-mono tracking-wider transition-all active:scale-95"
                  >
                    <Github className="w-3.5 h-3.5 text-aqua" />
                    <span>GITHUB REPOSITORY</span>
                  </a>
                )}
              </div>
            </div>

            {/* Right: Authentic Architecture Blueprint (No invented stats or fake screenshots) */}
            <div className="lg:col-span-5">
              <div className="relative w-full rounded-2xl border border-aqua/20 bg-sapphire-abyss/75 p-5 shadow-2xl space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-aqua/15 text-[10px] font-mono text-silver-muted">
                  <span className="text-aqua-crystal">{active.number} // ARCHITECTURE OVERVIEW</span>
                  <span className={active.liveUrl ? 'text-turquoise-glow' : 'text-guppy-light'}>
                    {active.deploymentStatus}
                  </span>
                </div>

                {/* Clean system stack topology */}
                <div className="space-y-3 py-2">
                  <div className="p-3.5 rounded-xl border border-aqua/15 bg-sapphire-deep/60">
                    <div className="text-[10px] font-mono text-aqua uppercase tracking-wider mb-1">
                      DOMAIN CLASSIFICATION
                    </div>
                    <div className="text-sm font-medium text-softwhite-pure">{active.type}</div>
                  </div>

                  <div className="p-3.5 rounded-xl border border-aqua/15 bg-sapphire-deep/60">
                    <div className="text-[10px] font-mono text-turquoise-glow uppercase tracking-wider mb-2">
                      VERIFIED STACK LAYERS
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {active.techStack.map((item) => (
                        <span
                          key={item}
                          className="px-2 py-0.5 rounded bg-sapphire-abyss/80 border border-aqua/15 text-[11px] font-mono text-silver-light"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl border border-aqua/15 bg-sapphire-deep/60">
                    <div className="text-[10px] font-mono text-guppy-light uppercase tracking-wider mb-1">
                      SOURCE REPOSITORY
                    </div>
                    <a
                      href={active.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-silver-light hover:text-aqua-crystal break-all transition-colors"
                    >
                      {active.githubUrl}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
