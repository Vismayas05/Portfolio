import React from 'react';
import { personalProfile } from '../../data/portfolioData';
import { ArrowDown, Terminal, ChevronRight } from 'lucide-react';

export default function HeroSection({ onEnterTunnel }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between px-6 sm:px-12 md:px-20 lg:px-28 pt-28 sm:pt-36 pb-12 select-none"
    >
      {/* 1. Top Telemetry Bar */}
      <div className="flex items-center justify-between border-b border-silver/10 pb-4">
        <div className="inline-flex items-center space-x-2.5 px-3.5 py-1 rounded-full border border-silver/20 bg-graphite-card/60 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          <span className="text-[11px] font-mono tracking-widest text-silver-light uppercase">
            ARCHITECTURAL TUNNEL // 2026
          </span>
        </div>

        <div className="hidden sm:flex items-center space-x-3 text-xs font-mono text-silver-muted tracking-wider">
          <span className="text-gold/80">{personalProfile.status}</span>
          <span className="text-silver/30">•</span>
          <span>{personalProfile.coordinates}</span>
        </div>
      </div>

      {/* 2. Main Central Typography: "VIS MAYA" */}
      <div className="my-auto max-w-5xl py-12">
        <div className="flex items-center space-x-3 text-xs sm:text-sm font-mono tracking-mega text-gold uppercase mb-4">
          <Terminal className="w-3.5 h-3.5 text-gold" />
          <span>PORTFOLIO DESTINATION // CS UNDERGRADUATE</span>
        </div>

        {/* Large Architectural Typography */}
        <h1 className="text-6xl sm:text-8xl md:text-9xl font-sans font-extralight tracking-tight text-softwhite leading-[0.92] mb-6">
          <span className="inline-block hover:text-gold transition-colors duration-500">VIS</span>
          <span className="text-silver-gold font-light ml-4 sm:ml-8 inline-block italic font-serif">MAYA</span>
          <span className="text-gold font-light ml-2">.</span>
        </h1>

        {/* Subtitle & Focus */}
        <div className="flex flex-wrap items-center gap-3 text-sm sm:text-base md:text-lg font-mono text-softwhite-dim mb-6 tracking-wide">
          <span className="text-gold font-medium">{personalProfile.role}</span>
          <span className="text-silver/40">•</span>
          <span className="text-silver-light">{personalProfile.focus}</span>
        </div>

        {/* Introduction */}
        <p className="text-sm sm:text-base text-softwhite-muted font-sans font-light leading-relaxed max-w-2xl mb-10">
          Pursuing {personalProfile.education.degree} at {personalProfile.education.institution} ({personalProfile.education.year}).
          Building robust full-stack software, exploring generative AI workflows, and crafting modern digital experiences.
        </p>

        {/* Calls to Action */}
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={onEnterTunnel}
            className="group inline-flex items-center space-x-3.5 px-7 py-3.5 rounded-full border border-gold/50 bg-graphite-card/80 hover:bg-gold/20 text-softwhite hover:text-softwhite-pure transition-all duration-300 shadow-xl shadow-black/60 hover:border-gold active:scale-95 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
          >
            <span className="text-xs sm:text-sm font-mono tracking-widest uppercase font-medium">
              ENTER TUNNEL
            </span>
            <ArrowDown className="w-4 h-4 text-gold group-hover:translate-y-1 transition-transform" />
          </button>

          <a
            href="#projects"
            className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-full border border-silver/20 hover:border-silver/40 bg-graphite-deep/40 text-silver-light hover:text-softwhite text-xs sm:text-sm font-mono tracking-wider transition-all"
          >
            <span>VIEW PROJECTS</span>
            <ChevronRight className="w-3.5 h-3.5 text-silver-muted" />
          </a>
        </div>
      </div>

      {/* 3. Bottom Perspective Indicator */}
      <div className="flex items-center justify-between text-xs font-mono text-silver-muted/70 tracking-widest border-t border-silver/10 pt-4">
        <div className="flex items-center space-x-2">
          <span className="w-1.5 h-1.5 rounded-full bg-silver-muted/50" />
          <span>SCROLL TO ADVANCE TUNNEL CAMERA</span>
        </div>
        <div className="hidden md:block">
          <span>00 // ENTRANCE</span>
        </div>
      </div>
    </section>
  );
}
