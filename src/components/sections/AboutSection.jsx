import React from 'react';
import { personalInfo, coreDisciplines } from '../../data/portfolioData';
import AboutCanvas from '../canvas/AboutCanvas';
import { GraduationCap, Compass, Sparkles, ExternalLink, ArrowRight, Layers, Cpu, Database } from 'lucide-react';

export default function AboutSection() {
  const getIcon = (id) => {
    switch (id) {
      case 'fullstack':
        return <Layers className="w-5 h-5 text-gold" />;
      case 'ai':
        return <Cpu className="w-5 h-5 text-gold" />;
      default:
        return <Database className="w-5 h-5 text-gold" />;
    }
  };

  return (
    <section id="about" className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20 z-10">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-gold/15 pb-8 gap-6">
          <div>
            <div className="inline-flex items-center space-x-2.5 px-3 py-1 rounded-full border border-gold/30 bg-espresso-dark/60 backdrop-blur-md mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              <span className="text-[11px] font-mono tracking-widest text-gold-light uppercase">
                SECTOR 02 // TRAJECTORY & ESSENCE
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-light text-ivory tracking-tight">
              About <span className="italic font-serif text-gold-gradient">Vismaya S</span>
            </h2>
          </div>

          <div className="text-xs font-mono text-ivory-muted/70 tracking-wider flex items-center space-x-2">
            <Compass className="w-4 h-4 text-gold/80" />
            <span>TRAVANCORE ENGINEERING COLLEGE • KERALA, IN</span>
          </div>
        </div>

        {/* Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          {/* Left Column: Authentic Story & Academic Foundation */}
          <div className="lg:col-span-7 space-y-6">
            <div className="editorial-card p-6 md:p-8 rounded-2xl border border-gold/25 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center space-x-3 text-gold text-xs font-mono mb-4">
                <GraduationCap className="w-4 h-4" />
                <span className="tracking-wider uppercase">ACADEMIC FOUNDATION</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-serif text-ivory-light mb-3">
                {personalInfo.education.degree}
              </h3>
              <p className="text-sm font-mono text-gold-light/90 mb-5">
                {personalInfo.education.institution} • {personalInfo.education.location}
              </p>

              <p className="text-sm sm:text-base text-ivory-muted/90 font-sans font-light leading-relaxed mb-4">
                My journey into computing began with deep fascination for how deterministic logic breathes life into dynamic digital worlds. Grounded in the rigorous computer science curriculum at Travancore Engineering College, I developed a strong foundation in low-level memory awareness with C, structured object-oriented paradigms in Java, and relational database modeling.
              </p>

              <p className="text-sm sm:text-base text-ivory-muted/90 font-sans font-light leading-relaxed">
                As technology evolved toward ubiquitous distributed systems, I transitioned naturally into modern full-stack web engineering with the MERN ecosystem and Spring Boot. Today, my focus unites high-performance web systems with the transformative frontiers of AI Engineering — exploring Machine Learning foundations, Retrieval-Augmented Generation (RAG), and intelligent agent architectures.
              </p>
            </div>

            {/* Quick Credentials / Signals */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl border border-gold/15 bg-espresso/40">
                <div className="text-[10px] font-mono uppercase tracking-wider text-gold mb-1">
                  PRIMARY FOCUS
                </div>
                <div className="text-sm font-serif font-medium text-ivory-light">
                  Full Stack Development & AI Engineering
                </div>
                <p className="text-xs text-ivory-muted/80 mt-1 font-sans">
                  Crafting end-to-end architectures and intelligent software systems.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-gold/15 bg-espresso/40">
                <div className="text-[10px] font-mono uppercase tracking-wider text-gold mb-1">
                  CORE VALUES
                </div>
                <div className="text-sm font-serif font-medium text-ivory-light">
                  Architectural Rigor & Continuous Curiosity
                </div>
                <p className="text-xs text-ivory-muted/80 mt-1 font-sans">
                  Clean maintainable code, verifiable systems, and community impact.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Astrolabe & Celestial Artifact */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div className="w-full relative rounded-2xl border border-gold/20 bg-espresso-dark/40 backdrop-blur-md p-4 overflow-hidden flex flex-col items-center">
              <div className="w-full flex items-center justify-between text-[10px] font-mono text-gold/80 px-2 py-1 border-b border-gold/10">
                <span>ASTROLABE // ARTIFACT 01</span>
                <span>HARMONIC ORBIT</span>
              </div>

              <AboutCanvas />

              <div className="w-full text-center py-2 border-t border-gold/10 text-[11px] font-mono text-ivory-muted/70">
                Interlocking Celestial Coordinates of Knowledge & Craft
              </div>
            </div>
          </div>
        </div>

        {/* 3 Core Disciplines */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {coreDisciplines.map((discipline, idx) => (
            <div
              key={discipline.id}
              className="editorial-card editorial-card-hover p-6 rounded-2xl border border-gold/20 bg-espresso-dark/60 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl border border-gold/30 bg-espresso flex items-center justify-center">
                    {getIcon(discipline.id)}
                  </div>
                  <span className="text-[11px] font-mono text-gold/80">0{idx + 1} // DOMAIN</span>
                </div>

                <h3 className="text-lg font-serif font-medium text-ivory-light mb-2">
                  {discipline.label}
                </h3>
                <p className="text-xs text-ivory-muted/90 font-sans leading-relaxed mb-5">
                  {discipline.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-gold/10">
                <div className="text-[10px] font-mono text-gold mb-2 uppercase tracking-wider">
                  CORE COMPETENCIES
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {discipline.competencies.map((comp) => (
                    <span
                      key={comp}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-espresso border border-gold/15 text-ivory-muted"
                    >
                      {comp}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
