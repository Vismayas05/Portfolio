import React, { useState, useEffect } from 'react';
import { featuredProjects, skillsData, personalInfo, experienceData } from '../../data/portfolioData';
import { Layers, Cpu, Orbit, X, ArrowUpRight, Github, Linkedin, BookOpen, ExternalLink } from 'lucide-react';

export default function OrbitalTelemetry({ onClose }) {
  const [activeTab, setActiveTab] = useState('projects');

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Celestial Telemetry"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 pointer-events-auto bg-black/60 backdrop-blur-md animate-fadeIn"
    >
      <div className="relative w-full max-w-4xl max-h-[88vh] overflow-y-auto editorial-card rounded-2xl border border-gold/40 p-6 md:p-8 text-ivory shadow-2xl">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-gold/15 pb-5 mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center bg-espresso">
              <Orbit className="w-4 h-4 text-gold animate-spin-slow" />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-mega text-gold">
                CELESTIAL TELEMETRY ACTIVE
              </div>
              <h2 className="text-xl md:text-2xl font-serif font-normal tracking-wide text-ivory-light">
                {personalInfo.name} <span className="text-bronze/70 text-base font-sans">— System Architecture</span>
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full border border-gold/20 hover:border-gold/50 bg-espresso/50 hover:bg-gold/10 text-ivory-muted hover:text-ivory transition-colors"
            title="Close telemetry view"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Verified Social Channels in Telemetry */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl border border-gold/15 bg-espresso-dark/40 mb-6 text-xs font-mono">
          <span className="text-ivory-muted">VERIFIED PROFILES:</span>
          <div className="flex items-center space-x-3">
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 text-gold hover:text-gold-light"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
            <span className="text-bronze/40">•</span>
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 text-gold hover:text-gold-light"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center space-x-2 border-b border-gold/10 pb-4 mb-6 text-xs font-mono tracking-wider overflow-x-auto">
          <button
            onClick={() => setActiveTab('projects')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center space-x-2 ${
              activeTab === 'projects'
                ? 'bg-gold/20 text-gold-light border border-gold/40'
                : 'text-ivory-muted hover:text-ivory hover:bg-espresso-light/30'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>PRIMARY PROJECTS (3)</span>
          </button>

          <button
            onClick={() => setActiveTab('skills')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center space-x-2 ${
              activeTab === 'skills'
                ? 'bg-gold/20 text-gold-light border border-gold/40'
                : 'text-ivory-muted hover:text-ivory hover:bg-espresso-light/30'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>TECHNICAL MATRIX</span>
          </button>

          <button
            onClick={() => setActiveTab('background')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center space-x-2 ${
              activeTab === 'background'
                ? 'bg-gold/20 text-gold-light border border-gold/40'
                : 'text-ivory-muted hover:text-ivory hover:bg-espresso-light/30'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>BACKGROUND & PRACTICUM</span>
          </button>
        </div>

        {/* Tab 1: Featured Projects */}
        {activeTab === 'projects' && (
          <div className="space-y-4">
            <p className="text-xs text-ivory-muted font-sans leading-relaxed">
              Real-world software systems engineered across full-stack and AI domains:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {featuredProjects.map((project, idx) => (
                <div
                  key={project.id}
                  className="editorial-card-hover p-5 rounded-xl border border-gold/20 bg-espresso-dark/60 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-mono text-gold mb-2">
                      <span>0{idx + 1} // ORBITAL NODE</span>
                      <span className="text-bronze-light">{project.status}</span>
                    </div>
                    <h3 className="text-lg font-serif font-medium text-ivory-light mb-1">
                      {project.title}
                    </h3>
                    <div className="text-[11px] font-mono text-gold/80 mb-3">
                      {project.tagline}
                    </div>
                    <p className="text-xs text-ivory-muted/90 leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-gold/10 mb-3">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-espresso border border-gold/15 text-ivory-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 text-[11px] font-mono text-gold hover:text-gold-light"
                    >
                      <span>Repository</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Technical Matrix */}
        {activeTab === 'skills' && (
          <div className="space-y-6">
            <p className="text-xs text-ivory-muted leading-relaxed font-sans">
              Verified core capabilities across frontend architectures, backend systems, databases, and AI concepts:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(skillsData).slice(0, 4).map(([key, section]) => (
                <div key={key} className="p-4 rounded-xl border border-gold/15 bg-espresso-dark/40">
                  <div className="text-xs font-mono uppercase tracking-wider text-gold mb-2 flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                    <span>{section.title}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {section.items.map((item) => (
                      <span key={item.name} className="text-xs px-2.5 py-1 rounded-md border border-gold/20 bg-espresso/80 text-ivory">
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Background & Practicum */}
        {activeTab === 'background' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl border border-gold/20 bg-espresso-dark/50">
              <div className="text-xs font-mono text-gold mb-1">ACADEMIC FOUNDATION</div>
              <h4 className="text-base font-serif font-medium text-ivory-light">
                {personalInfo.education.degree}
              </h4>
              <p className="text-xs text-ivory-muted mt-1 font-mono">
                {personalInfo.education.institution} • {personalInfo.education.location}
              </p>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-gold">
                Practical Experience & Coordinated Activities
              </div>
              {experienceData.map((exp, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-gold/15 bg-espresso/40">
                  <div className="flex items-center justify-between">
                    <h5 className="text-sm font-medium text-ivory-light">{exp.role}</h5>
                    <span className="text-[11px] font-mono text-bronze-light">{exp.organization}</span>
                  </div>
                  <p className="text-xs text-ivory-muted mt-1.5 leading-relaxed font-sans">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer Note */}
        <div className="mt-6 pt-4 border-t border-gold/10 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-ivory-muted/70 gap-2">
          <span>COSMIC TELEMETRY MODE // REACTIVE 3D VIEWPORT</span>
          <button
            onClick={onClose}
            className="text-gold hover:text-gold-light underline underline-offset-4"
          >
            Close & Back to Orbit View
          </button>
        </div>
      </div>
    </div>
  );
}
