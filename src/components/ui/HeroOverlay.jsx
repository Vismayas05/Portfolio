import React from 'react';
import { Orbit, Compass, ArrowRight, Sparkles, Code2, BrainCircuit, Database } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';

export default function HeroOverlay({ onExplore, isExploring }) {
  return (
    <div className="relative z-10 w-full min-h-screen flex flex-col justify-between px-6 md:px-12 lg:px-20 pt-28 pb-10 pointer-events-none select-none">
      {/* Top Space Filler */}
      <div className="w-full flex justify-between items-start">
        {/* Left Editorial Metadata */}
        <div className="hidden md:flex flex-col space-y-1 text-xs font-mono text-ivory-muted/70 tracking-widest">
          <span className="text-gold uppercase tracking-mega">ORBITAL SECTOR 01</span>
          <span>SYS.VER // 2.4.0</span>
          <span>EQUILIBRIUM: STABLE</span>
        </div>

        {/* Right Academic Credential */}
        <div className="hidden md:flex flex-col items-end space-y-1 text-xs font-mono text-ivory-muted/80 tracking-wider">
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span className="text-ivory">{personalInfo.education.degree}</span>
          </div>
          <span className="text-gold/90">{personalInfo.education.institution}</span>
        </div>
      </div>

      {/* Main Hero Centerpiece */}
      <div className="my-auto max-w-3xl pointer-events-auto">
        {/* Editorial Sub-kicker */}
        <div className="inline-flex items-center space-x-3 px-3.5 py-1.5 rounded-full border border-gold/30 bg-espresso-dark/60 backdrop-blur-md mb-6">
          <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse" />
          <span className="text-[11px] font-mono tracking-widest text-gold-light uppercase">
            CREATIVE PORTFOLIO // CELESTIAL CANVAS
          </span>
        </div>

        {/* Name Headline */}
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-serif font-light tracking-tight text-ivory leading-[1.05] mb-4">
          <span className="block text-ivory font-serif">Vismaya</span>
          <span className="block text-gold-gradient italic font-serif -mt-2">S</span>
        </h1>

        {/* Headline Role */}
        <div className="flex flex-wrap items-center gap-3 text-sm sm:text-base md:text-lg font-mono text-ivory-light mb-6 tracking-wide">
          <span className="text-gold uppercase tracking-wider font-semibold">
            Full Stack Developer
          </span>
          <span className="text-bronze">•</span>
          <span className="text-ivory uppercase tracking-wider">
            AI Engineer
          </span>
        </div>

        {/* Authentic Narrative Statement */}
        <p className="text-sm sm:text-base text-ivory-muted/90 font-sans font-light leading-relaxed max-w-xl mb-8 backdrop-blur-xs">
          {personalInfo.mission}
        </p>

        {/* Primary Interactive CTA: "EXPLORE MY WORLD" */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <button
            onClick={onExplore}
            className="group relative inline-flex items-center space-x-4 px-8 py-4 rounded-full border border-gold/50 bg-espresso/80 hover:bg-gold/20 text-ivory hover:text-gold-light transition-all duration-500 shadow-xl shadow-black/50 hover:shadow-gold/10 hover:border-gold active:scale-95"
          >
            {/* Pulsing ring aura */}
            <span className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-gold/30 to-bronze/30 blur-sm opacity-70 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative flex items-center space-x-3">
              <div className="w-7 h-7 rounded-full border border-gold/60 flex items-center justify-center bg-espresso group-hover:rotate-180 transition-transform duration-700">
                <Orbit className="w-4 h-4 text-gold" />
              </div>
              <span className="text-xs sm:text-sm font-mono tracking-widest uppercase font-medium">
                EXPLORE MY WORLD
              </span>
              <ArrowRight className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          {/* Quick micro indicator */}
          <div className="text-[11px] font-mono text-ivory-muted/60 pl-2">
            <span>[ PRESS TO ENGAGE CELESTIAL TELEMETRY ]</span>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Ticker & Quick Signals */}
      <div className="w-full pt-8 border-t border-gold/15 flex flex-col md:flex-row items-start md:items-end justify-between gap-4 pointer-events-auto">
        {/* Core Domains */}
        <div className="flex flex-wrap items-center gap-6 text-xs font-mono text-ivory-muted">
          <div className="flex items-center space-x-2">
            <Code2 className="w-3.5 h-3.5 text-gold" />
            <span>REACT • NODE.JS • SPRING BOOT</span>
          </div>
          <span className="hidden sm:inline text-bronze/40">•</span>
          <div className="flex items-center space-x-2">
            <BrainCircuit className="w-3.5 h-3.5 text-gold" />
            <span>AI CONCEPTS • RAG • LLMS</span>
          </div>
          <span className="hidden sm:inline text-bronze/40">•</span>
          <div className="flex items-center space-x-2">
            <Database className="w-3.5 h-3.5 text-gold" />
            <span>POSTGRESQL • MONGODB • MYSQL</span>
          </div>
        </div>

        {/* Verified Status */}
        <div className="flex items-center space-x-3 text-[11px] font-mono text-gold-light/80">
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping" />
          <span>{personalInfo.status}</span>
        </div>
      </div>
    </div>
  );
}
