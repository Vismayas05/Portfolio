import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { personalProfile } from '../../data/portfolioData';
import { ArrowDown, Terminal, ChevronRight } from 'lucide-react';

export default function HeroSection({ onEnterTunnel }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 });

      tl.fromTo(
        '.hero-telemetry',
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      )
        .fromTo(
          '.hero-eyebrow',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo(
          '.hero-name',
          { opacity: 0, y: 32 },
          { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' },
          '-=0.35'
        )
        .fromTo(
          '.hero-subtitle',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          '.hero-intro',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.35'
        )
        .fromTo(
          '.hero-cta',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo(
          '.hero-footer',
          { opacity: 0 },
          { opacity: 1, duration: 0.5, ease: 'power2.out' },
          '-=0.2'
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen w-full flex flex-col justify-between px-6 sm:px-12 md:px-20 lg:px-28 pt-28 sm:pt-36 pb-12 select-none"
    >
      {/* 1. Top Telemetry Bar */}
      <div className="hero-telemetry flex items-center justify-between border-b border-silver/10 pb-4">
        <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full border border-silver/20 bg-graphite-card/60 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          <span className="text-[11px] font-mono tracking-widest text-silver-light uppercase">
            CINEMATIC ARCHITECTURAL TUNNEL // 2026
          </span>
        </div>

        <div className="hidden sm:flex items-center space-x-3 text-xs font-mono text-silver-muted tracking-wider">
          <span className="text-gold/90">{personalProfile.status}</span>
          <span className="text-silver/30">•</span>
          <span>{personalProfile.coordinates}</span>
        </div>
      </div>

      {/* 2. Main Central Editorial Typography */}
      <div className="my-auto max-w-5xl py-8 sm:py-12">
        {/* Eyebrow */}
        <div className="hero-eyebrow flex items-center space-x-2.5 text-xs sm:text-sm font-mono tracking-mega text-gold uppercase mb-5">
          <Terminal className="w-3.5 h-3.5 flex-shrink-0 text-gold" />
          <span>PORTFOLIO — CS UNDERGRADUATE // 2026</span>
        </div>

        {/* Hero Headline: Unified Typography (Plus Jakarta Sans throughout) */}
        <h1
          className="hero-name font-sans font-light tracking-tight text-softwhite leading-[0.90] mb-6 flex flex-wrap items-baseline"
          style={{ fontSize: 'clamp(3.2rem, 11vw, 8.5rem)' }}
        >
          <span className="font-extralight tracking-tight text-softwhite hover:text-gold transition-colors duration-300 cursor-default">
            VIS
          </span>
          <span className="font-normal text-silver-gold tracking-tight ml-3 sm:ml-5">
            MAYA
          </span>
          <span className="text-gold font-light ml-2">S.</span>
        </h1>

        {/* Professional Subtitle */}
        <div className="hero-subtitle flex flex-wrap items-center gap-3 text-sm sm:text-base md:text-lg font-mono text-softwhite-dim mb-6 tracking-wide">
          <span className="text-gold font-medium">{personalProfile.role}</span>
          <span className="text-silver/35">•</span>
          <span className="text-silver-light">{personalProfile.focus}</span>
        </div>

        {/* Introduction */}
        <p className="hero-intro text-sm sm:text-base text-softwhite-muted font-sans font-light leading-relaxed max-w-2xl mb-10">
          Pursuing {personalProfile.education.degree} at {personalProfile.education.institution} ({personalProfile.education.year}).
          Building full-stack systems, exploring generative AI workflows, and crafting modern digital experiences.
        </p>

        {/* Action CTAs */}
        <div className="hero-cta flex flex-wrap items-center gap-4">
          <button
            onClick={onEnterTunnel}
            className="group inline-flex items-center space-x-3 px-7 py-3.5 rounded-full border border-gold/60 bg-graphite-card/80 hover:bg-gold/20 text-softwhite hover:text-softwhite-pure transition-all duration-300 shadow-xl shadow-black/60 hover:border-gold active:scale-95 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
          >
            <span className="text-xs sm:text-sm font-mono tracking-widest uppercase font-medium">
              EXPLORE PORTFOLIO
            </span>
            <ArrowDown className="w-4 h-4 text-gold group-hover:translate-y-1 transition-transform duration-300" />
          </button>

          <a
            href="#projects"
            className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-full border border-silver/20 hover:border-silver/40 bg-graphite-deep/50 hover:bg-graphite-surface text-silver-light hover:text-softwhite text-xs sm:text-sm font-mono tracking-wider transition-all duration-300 active:scale-95"
          >
            <span>VIEW PROJECTS</span>
            <ChevronRight className="w-3.5 h-3.5 text-silver-muted" />
          </a>
        </div>
      </div>

      {/* 3. Bottom Perspective Indicator */}
      <div className="hero-footer flex items-center justify-between text-xs font-mono text-silver-muted/60 tracking-widest border-t border-silver/10 pt-4">
        <div className="flex items-center space-x-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-gold/70 animate-pulse" />
          <span>SCROLL TO ADVANCE TUNNEL CAMERA</span>
        </div>
        <span className="hidden md:inline">00 // ENTRANCE</span>
      </div>
    </section>
  );
}
