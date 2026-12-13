import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalProfile } from '../../data/portfolioData';
import { ArrowDown, Download, FileText } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ onExplore }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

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
      className="relative min-h-screen w-full flex flex-col justify-between px-6 sm:px-12 md:px-20 lg:px-28 pt-28 sm:pt-36 pb-12 select-none"
    >
      {/* Top subtle depth coordinate indicator */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex items-center justify-between border-b border-aqua/15 pb-4">
        <div className="inline-flex items-center space-x-2.5 text-[11px] font-mono tracking-widest text-aqua-crystal/90 uppercase">
          <span className="w-2 h-2 rounded-full bg-guppy animate-pulse" />
          <span>01 // SURFACE WATER</span>
        </div>
        <div className="hidden sm:block text-xs font-mono text-silver-muted tracking-wider">
          {personalProfile.coordinates}
        </div>
      </div>

      {/* Main Left-Aligned Editorial Identity — keeps right pond space (desktop) & upper pond space (mobile) clear for the orange guppy */}
      <div className="hero-content relative z-10 w-full max-w-7xl mx-auto mt-auto mb-8 md:my-auto py-8 md:py-12">
        <div className="max-w-xl lg:max-w-2xl">
          <div className="hero-eyebrow text-xs font-mono tracking-widest text-turquoise-glow uppercase mb-4">
            PORTFOLIO // 2026
          </div>

          <h1
            className="hero-name font-sans font-extrabold tracking-tight text-softwhite-pure leading-[0.95] mb-5"
            style={{ fontSize: 'clamp(3.1rem, 8vw, 6.2rem)' }}
          >
            {personalProfile.name}
          </h1>

          <p className="hero-subtitle text-lg sm:text-xl md:text-2xl font-sans font-medium text-aqua-crystal tracking-tight mb-3">
            {personalProfile.role}
          </p>

          <p className="hero-focus text-sm sm:text-base font-mono text-silver-light tracking-wide mb-10">
            {personalProfile.heroSubtitle}
          </p>

          <div className="hero-action flex flex-wrap items-center gap-3.5">
            <a
              href={personalProfile.cvUrl}
              download={personalProfile.cvFilename}
              className="group inline-flex items-center space-x-2.5 px-7 py-3.5 rounded-full border border-guppy/75 bg-guppy/20 hover:bg-guppy/30 text-softwhite-pure transition-all duration-300 backdrop-blur-md shadow-xl shadow-sapphire-abyss/60 active:scale-95 focus:outline-none focus-visible:ring-1 focus-visible:ring-guppy"
            >
              <Download className="w-4 h-4 text-guppy-light group-hover:translate-y-0.5 transition-transform duration-300" />
              <span className="text-xs sm:text-sm font-mono tracking-widest uppercase font-medium">
                Download CV
              </span>
            </a>

            <a
              href={personalProfile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center space-x-2.5 px-6 py-3.5 rounded-full border border-aqua/40 bg-sapphire-deep/55 hover:bg-sapphire-base/75 hover:border-aqua text-softwhite-pure transition-all duration-300 backdrop-blur-md shadow-xl shadow-sapphire-abyss/60 active:scale-95 focus:outline-none focus-visible:ring-1 focus-visible:ring-aqua"
            >
              <FileText className="w-4 h-4 text-aqua-crystal" />
              <span className="text-xs sm:text-sm font-mono tracking-widest uppercase font-medium">
                View CV
              </span>
            </a>

            <button
              type="button"
              onClick={onExplore}
              className="group inline-flex items-center space-x-2.5 px-6 py-3.5 rounded-full border border-aqua/25 bg-sapphire-abyss/45 hover:bg-sapphire-deep/75 hover:border-aqua/60 text-silver-light hover:text-softwhite-pure transition-all duration-300 backdrop-blur-md active:scale-95 focus:outline-none focus-visible:ring-1 focus-visible:ring-aqua"
            >
              <span className="text-xs sm:text-sm font-mono tracking-widest uppercase font-medium">
                Explore
              </span>
              <ArrowDown className="w-4 h-4 text-aqua group-hover:translate-y-0.5 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>

      {/* Minimal Scroll Cue */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex items-center justify-between text-[11px] font-mono text-silver-muted/80 tracking-widest border-t border-aqua/10 pt-4">
        <div className="flex items-center space-x-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-aqua/80" />
          <span>SCROLL TO SWIM DEEPER</span>
        </div>
        <span className="hidden md:inline">01 // HERO</span>
      </div>
    </section>
  );
}
