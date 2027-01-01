import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalProfile } from '../../data/portfolioData';
import { ArrowDown, Volume2, VolumeX } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ onExplore, musicPlaying = false, onToggleMusic }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 });

      tl.fromTo(
        '.hero-eyebrow',
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }
      )
        .fromTo(
          '.hero-name',
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' },
          '-=0.35'
        )
        .fromTo(
          '.hero-subtitle',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' },
          '-=0.45'
        )
        .fromTo(
          '.hero-focus',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          '.hero-action',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.35'
        );

      gsap.to('.hero-content', {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '60% top',
          scrub: 0.8,
        },
        opacity: 0,
        y: -45,
        ease: 'power2.in',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen w-full flex flex-col justify-between px-6 sm:px-12 md:px-20 lg:px-28 pt-24 sm:pt-32 pb-10 select-none"
    >
      {/* Top subtle editorial coordinate bar */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex items-center justify-between border-b border-sage/15 pb-4">
        <div className="inline-flex items-center space-x-2.5 text-[11px] font-mono tracking-widest text-sage-light/85 uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          <span>{personalProfile.status}</span>
        </div>
        <div className="hidden sm:block text-xs font-mono text-sage-muted tracking-wider">
          {personalProfile.coordinates}
        </div>
      </div>

      {/* Main Editorial Composition — keeps center & right pond expanse unobstructed for koi & ripples */}
      <div className="hero-content relative z-10 w-full max-w-7xl mx-auto mt-auto mb-6 md:my-auto py-8">
        <div className="max-w-xl">
          <div className="hero-eyebrow text-xs font-mono tracking-widest text-gold-light/90 uppercase mb-3">
            {personalProfile.focus}
          </div>

          <h1
            className="hero-name font-serif font-medium tracking-tight text-softwhite-pure leading-[0.94] mb-4 drop-shadow-[0_6px_28px_rgba(3,14,9,0.75)]"
            style={{ fontSize: 'clamp(3.4rem, 8.5vw, 6.8rem)' }}
          >
            {personalProfile.name}
          </h1>

          <p className="hero-subtitle font-serif italic text-xl sm:text-2xl md:text-3xl text-sage-light/95 tracking-normal mb-4 drop-shadow-[0_3px_14px_rgba(3,14,9,0.75)]">
            {personalProfile.role}
          </p>

          <p className="hero-focus text-sm sm:text-base font-sans font-light text-softwhite-dim/95 leading-relaxed max-w-lg mb-8 drop-shadow-[0_2px_12px_rgba(3,14,9,0.8)]">
            {personalProfile.heroIntro}
          </p>

          <div className="hero-action flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExplore}
              className="group inline-flex items-center space-x-3 px-7 py-3.5 rounded-full border border-gold/45 bg-pond-deep/65 hover:bg-pond-forest/80 hover:border-gold text-softwhite-pure transition-all duration-300 backdrop-blur-md shadow-xl shadow-pond-abyss/70 active:scale-95 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
            >
              <span className="text-xs sm:text-sm font-mono tracking-widest uppercase font-medium">
                Explore Pond
              </span>
              <ArrowDown className="w-4 h-4 text-gold-light group-hover:translate-y-0.5 transition-transform duration-300" />
            </button>

            {onToggleMusic && (
              <button
                type="button"
                onClick={onToggleMusic}
                className="pond-panel pond-panel-hover inline-flex items-center space-x-3 px-4 py-2.5 rounded-full text-xs font-mono text-sage-light"
              >
                {musicPlaying ? (
                  <Volume2 className="w-3.5 h-3.5 text-gold-light" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5 text-sage-muted" />
                )}
                <span>{musicPlaying ? 'Pond Ambient · On' : 'Pond Ambient · Off'}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Minimal Interaction & Scroll Cue */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex items-center justify-between text-[11px] font-mono text-sage-muted/85 tracking-widest border-t border-sage/10 pt-4">
        <div className="flex items-center space-x-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-gold/80" />
          <span>MOVE OR TAP WATER TO RIPPLE · SCROLL TO EXPLORE</span>
        </div>
        <span className="hidden md:inline">01 // HOME</span>
      </div>
    </section>
  );
}
