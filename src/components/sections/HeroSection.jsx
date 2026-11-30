import React, { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalProfile } from '../../data/portfolioData';
import { ArrowDown, ChevronRight, Terminal, Sparkles } from 'lucide-react';
import Hero3DExperience from '../canvas/Hero3DExperience';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ onEnterTunnel }) {
  const heroRef = useRef(null);
  const subjectRef = useRef(null);
  const textRef = useRef(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);

  // Mouse move handler for smooth 3D parallax
  const handleMouseMove = useCallback((e) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = -(e.clientY / window.innerHeight) * 2 + 1;
    setPointer({ x, y });

    // Apply interactive 3D tilt to the central portrait subject
    if (subjectRef.current) {
      const tiltX = -y * 8; // degrees
      const tiltY = x * 10;
      const transX = x * 14;
      const transY = -y * 10;
      subjectRef.current.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translate3d(${transX}px, ${transY}px, 0)`;
    }
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  // GSAP ScrollTrigger for Hero dispersion and entrance
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      // 1. Entrance timeline
      const tl = gsap.timeline({ delay: 0.1 });

      tl.fromTo(
        '.hero-telemetry',
        { opacity: 0, y: -16 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
      )
        .fromTo(
          '.hero-massive-title',
          { opacity: 0, scale: 0.94, y: 30 },
          { opacity: 1, scale: 1, y: 0, duration: 1.1, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          '.hero-subject-container',
          { opacity: 0, scale: 0.92, y: 40 },
          { opacity: 1, scale: 1, y: 0, duration: 1.0, ease: 'power3.out' },
          '-=0.8'
        )
        .fromTo(
          '.hero-pedestal',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
          '-=0.6'
        )
        .fromTo(
          '.hero-hud',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
          '-=0.4'
        );

      if (prefersReduced) return;

      // 2. Scroll-driven dispersion animation:
      // The massive VISMAYA typography scales up, displaces, and fades into the particle cloud
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });

      gsap.to('.hero-massive-title', {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '70% top',
          scrub: 0.8,
        },
        scale: 1.18,
        letterSpacing: '0.08em',
        opacity: 0,
        y: -100,
        ease: 'power2.in',
      });

      // Subject glides gracefully down as camera advances into tunnel
      gsap.to('.hero-subject-container', {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '80% top',
          scrub: 0.8,
        },
        y: 80,
        scale: 0.95,
        opacity: 0,
        ease: 'power2.in',
      });

      // HUD fades out quickly on scroll
      gsap.to('.hero-hud', {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '30% top',
          scrub: true,
        },
        opacity: 0,
        y: -25,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[105vh] w-full flex flex-col justify-between items-center px-4 sm:px-8 md:px-14 lg:px-20 pt-24 sm:pt-28 pb-10 select-none overflow-hidden"
    >
      {/* 3D Scene: Floating Chess Sculptures, Prisms & Particle Dispersion */}
      <Hero3DExperience scrollProgress={scrollProgress} pointer={pointer} />

      {/* Studio Background Ambient Lighting & Gradients */}
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        {/* Soft center floor illumination like reference video */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[750px] rounded-full bg-gradient-to-b from-white/[0.07] via-gold/[0.04] to-transparent blur-[140px]" />
        {/* High-contrast dark vignette */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-graphite-void/60 to-graphite-void pointer-events-none" />
      </div>

      {/* Layer 1: Top Architectural Telemetry Bar */}
      <div className="hero-telemetry relative z-30 w-full flex items-center justify-between border-b border-silver/10 pb-3 sm:pb-4 max-w-7xl">
        <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full border border-silver/20 bg-graphite-card/70 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          <span className="text-[10px] sm:text-[11px] font-mono tracking-widest text-silver-light uppercase">
            VISMAYA S. // 3D ARCHITECTURAL EXPERIENCE
          </span>
        </div>

        <div className="hidden sm:flex items-center space-x-4 text-xs font-mono text-silver-muted tracking-wider">
          <span className="text-gold flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-gold" />
            FULL STACK + AI
          </span>
          <span className="text-silver/25">•</span>
          <span>{personalProfile.coordinates}</span>
        </div>
      </div>

      {/* Layer 2: ENORMOUS BOLD TYPOGRAPHY "VISMAYA" (Positioned behind subject) */}
      <div
        ref={textRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 select-none overflow-hidden"
      >
        <h1
          className="hero-massive-title font-sans font-black tracking-[-0.04em] text-black sm:text-[#0C0D11] select-none text-center leading-none"
          style={{
            fontSize: 'clamp(5rem, 20vw, 21rem)',
            textShadow: '0 0 1px rgba(255,255,255,0.06), 0 20px 60px rgba(0,0,0,0.95)',
          }}
        >
          VISMAYA
        </h1>
      </div>

      {/* Layer 3: CENTRAL 3D REAL PHOTOGRAPH WITH ARCHITECTURAL PEDESTAL (Overlaps Typography) */}
      <div className="hero-subject-container relative z-20 flex flex-col items-center justify-end my-auto pt-6 sm:pt-8 pointer-events-none">
        <div
          ref={subjectRef}
          className="hero-subject-wrapper relative transition-transform duration-200 ease-out will-change-transform flex flex-col items-center"
        >
          {/* Subtle Golden Rim Glow behind silhouette */}
          <div className="absolute -inset-6 rounded-full bg-gradient-to-t from-gold/15 via-transparent to-transparent blur-3xl -z-10" />

          {/* Real Cutout Photograph */}
          <img
            src={personalProfile.portraitCutout}
            alt={personalProfile.name}
            className="relative z-10 w-auto h-[48vh] sm:h-[58vh] md:h-[65vh] max-h-[680px] object-contain object-bottom filter drop-shadow-[0_25px_45px_rgba(0,0,0,0.85)] pointer-events-none"
            loading="eager"
            onError={(e) => {
              // Fallback to original portrait if cutout is unavailable
              e.currentTarget.src = personalProfile.portrait;
            }}
          />

          {/* Architectural Minimalist 3D Pedestal / Plinth */}
          <div className="hero-pedestal relative -mt-4 z-20 flex flex-col items-center">
            {/* Top metallic rim */}
            <div className="w-44 sm:w-60 md:w-72 h-[3px] rounded-full bg-gradient-to-r from-transparent via-gold to-transparent opacity-80 shadow-[0_0_12px_rgba(196,164,119,0.8)]" />
            {/* Upper plinth tier */}
            <div className="w-48 sm:w-64 md:w-80 h-3.5 bg-gradient-to-b from-graphite-card via-graphite-surface to-graphite-void border-x border-silver/20 rounded-t-sm shadow-xl" />
            {/* Lower plinth tier */}
            <div className="w-56 sm:w-72 md:w-96 h-4 bg-gradient-to-b from-graphite-surface to-black/90 border-t border-x border-silver/15 rounded-t-md shadow-2xl flex items-center justify-center">
              <span className="text-[9px] font-mono tracking-mega text-silver-muted uppercase opacity-75">
                VISMAYA S. // CS UNDERGRADUATE
              </span>
            </div>
            {/* Ground contact shadow */}
            <div className="w-64 sm:w-80 md:w-[420px] h-6 bg-black/80 blur-md rounded-full -mt-2 -z-10" />
          </div>
        </div>
      </div>

      {/* Layer 4: Interactive HUD, Subtitle, Intro & CTAs */}
      <div className="hero-hud relative z-30 w-full max-w-4xl flex flex-col items-center text-center mt-2 pb-2">
        {/* Subtitle */}
        <div className="hero-subtitle flex items-center justify-center space-x-3 text-xs sm:text-sm md:text-base font-mono tracking-widest text-silver-light font-medium uppercase mb-2 sm:mb-3">
          <span className="text-gold font-semibold">FULL STACK DEVELOPER</span>
          <span className="text-silver/40">|</span>
          <span className="text-silver-pure">AI ENGINEERING</span>
        </div>

        {/* Introduction */}
        <p className="hero-intro text-xs sm:text-sm md:text-base text-softwhite-muted font-sans font-light max-w-xl mb-5 leading-relaxed">
          {personalProfile.heroIntro}
        </p>

        {/* Action CTAs */}
        <div className="hero-cta flex flex-wrap items-center justify-center gap-3 sm:gap-4 pointer-events-auto">
          <button
            onClick={onEnterTunnel}
            className="group inline-flex items-center space-x-3 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full border border-gold/70 bg-graphite-card/90 hover:bg-gold/20 text-softwhite hover:text-softwhite-pure transition-all duration-300 shadow-xl shadow-black/80 hover:border-gold hover:shadow-gold/10 active:scale-95 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
          >
            <span className="text-xs sm:text-sm font-mono tracking-widest uppercase font-medium">
              EXPLORE PORTFOLIO
            </span>
            <ArrowDown className="w-4 h-4 text-gold group-hover:translate-y-1 transition-transform duration-300" />
          </button>

          <a
            href="#projects"
            className="inline-flex items-center space-x-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full border border-silver/20 hover:border-silver/40 bg-graphite-deep/60 hover:bg-graphite-surface text-silver-light hover:text-softwhite text-xs sm:text-sm font-mono tracking-wider transition-all duration-300 active:scale-95"
          >
            <span>VIEW PROJECTS</span>
            <ChevronRight className="w-3.5 h-3.5 text-silver-muted" />
          </a>
        </div>
      </div>

      {/* Layer 5: Bottom Perspective Scroll Prompt */}
      <div className="hero-telemetry relative z-30 w-full max-w-7xl flex items-center justify-between text-[11px] font-mono text-silver-muted/70 tracking-widest border-t border-silver/10 pt-3 mt-4">
        <div className="flex items-center space-x-2">
          <span className="w-1.5 h-1.5 rounded-full bg-gold/80 animate-pulse" />
          <span>SCROLL TO DISSOLVE 3D SCENE &amp; ENTER ARCHITECTURE</span>
        </div>
        <span className="hidden md:inline">DESTINATION 00 // THE HERO</span>
      </div>
    </section>
  );
}