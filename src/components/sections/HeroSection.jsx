import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalProfile } from '../../data/portfolioData';
import { ArrowDown, ChevronRight, Terminal, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ onEnterTunnel }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      // Entrance timeline
      const tl = gsap.timeline({ delay: 0.2 });

      tl.fromTo(
        '.hero-telemetry',
        { opacity: 0, y: -16 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
      )
        .fromTo(
          '.hero-eyebrow',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          '.hero-name',
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          '.hero-role',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.5'
        )
        .fromTo(
          '.hero-tagline',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          '.hero-meta',
          { opacity: 0 },
          { opacity: 1, duration: 0.5, ease: 'power2.out' },
          '-=0.3'
        )
        .fromTo(
          '.hero-actions',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.3'
        );

      if (prefersReduced) return;

      // Scroll-driven dissipation as visitor enters the tunnel corridor
      gsap.to('.hero-editorial-composition', {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '55% top',
          scrub: 0.8,
        },
        opacity: 0,
        y: -50,
        ease: 'power2.in',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen w-full flex flex-col justify-between px-6 sm:px-12 md:px-20 lg:px-28 pt-28 sm:pt-36 pb-12 select-none overflow-hidden"
    >
      {/* Top Telemetry Header */}
      <div className="hero-telemetry relative z-10 w-full flex items-center justify-between border-b border-silver/10 pb-4 max-w-7xl mx-auto">
        <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full border border-silver/20 bg-graphite-card/60 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          <span className="text-[10px] sm:text-[11px] font-mono tracking-widest text-silver-light uppercase font-medium">
            VISMAYA ORBIT // 3D INSTALLATION · 2026
          </span>
        </div>

        <div className="hidden sm:flex items-center space-x-4 text-xs font-mono text-silver-muted tracking-wider">
          <span className="text-gold flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-gold" />
            FULL STACK · AI ENGINEERING
          </span>
          <span className="text-silver/25">•</span>
          <span>{personalProfile.coordinates}</span>
        </div>
      </div>

      {/* Main Editorial Hero Composition (Floating over 3D Architectural Space) */}
      <div className="hero-editorial-composition relative z-10 w-full max-w-4xl mx-auto my-auto py-10 sm:py-16 flex flex-col items-center text-center">
        
        {/* Eyebrow Label */}
        <div className="hero-eyebrow flex items-center space-x-2.5 text-xs sm:text-sm font-mono tracking-mega text-gold uppercase mb-5">
          <Terminal className="w-4 h-4 text-gold flex-shrink-0" />
          <span>PORTFOLIO — CS UNDERGRADUATE // 2026</span>
        </div>

        {/* Name: Editorial Serif & Modern Sans Pairing */}
        <h1 className="hero-name text-6xl sm:text-8xl md:text-9xl font-serif font-bold tracking-tight text-[#F5F5F7] leading-[0.92] mb-5">
          Vismaya <span className="font-sans font-extralight text-transparent bg-clip-text bg-gradient-to-r from-gold via-silver-light to-gold">S.</span>
        </h1>

        {/* Professional Title */}
        <div className="hero-role flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-xs sm:text-sm md:text-base font-mono tracking-widest uppercase mb-6">
          <span className="px-3.5 py-1.5 rounded-md border border-gold/40 bg-gold/10 text-gold font-medium">
            FULL STACK DEVELOPER
          </span>
          <span className="text-silver/30">•</span>
          <span className="px-3.5 py-1.5 rounded-md border border-silver/20 bg-graphite-card/60 text-silver-light font-medium">
            AI ENGINEERING
          </span>
        </div>

        {/* Tagline */}
        <p className="hero-tagline text-base sm:text-xl text-softwhite-dim font-sans font-light leading-relaxed max-w-2xl mb-4">
          Building intelligent applications through code, creativity and engineering.
        </p>

        {/* Institutional Subtitle */}
        <p className="hero-meta text-xs sm:text-sm font-mono text-silver-muted tracking-wide mb-10">
          {personalProfile.education.degree} · {personalProfile.education.institution}
        </p>

        {/* Action CTAs */}
        <div className="hero-actions flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onEnterTunnel}
            className="group inline-flex items-center space-x-3 px-8 py-3.5 rounded-full border border-gold/70 bg-graphite-card/90 hover:bg-gold/25 text-softwhite hover:text-softwhite-pure transition-all duration-300 shadow-xl shadow-black/80 hover:border-gold hover:shadow-gold/10 active:scale-95 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
          >
            <span className="text-xs sm:text-sm font-mono tracking-widest uppercase font-medium">
              EXPLORE ARCHITECTURE
            </span>
            <ArrowDown className="w-4 h-4 text-gold group-hover:translate-y-1 transition-transform duration-300" />
          </button>

          <a
            href="#projects"
            className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-full border border-silver/20 hover:border-silver/40 bg-graphite-deep/60 hover:bg-graphite-surface text-silver-light hover:text-softwhite text-xs sm:text-sm font-mono tracking-wider transition-all duration-300 active:scale-95"
          >
            <span>VIEW PROJECTS</span>
            <ChevronRight className="w-3.5 h-3.5 text-silver-muted" />
          </a>
        </div>
      </div>

      {/* Bottom Perspective Scroll Telemetry */}
      <div className="hero-telemetry relative z-10 w-full max-w-7xl mx-auto flex items-center justify-between text-xs font-mono text-silver-muted/70 tracking-widest border-t border-silver/10 pt-4">
        <div className="flex items-center space-x-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          <span>SCROLL TO ADVANCE CONTINUOUS CAMERA JOURNEY</span>
        </div>
        <span className="hidden md:inline">DESTINATION 00 // THE ENTRANCE</span>
      </div>
    </section>
  );
}