import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalProfile } from '../../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const heroRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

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
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 py-28 select-none"
    >
      {/* Main Editorial Composition */}
      <div className="hero-content relative z-10 w-full max-w-7xl mx-auto">
        <div className="max-w-xl">

          <div className="hero-eyebrow text-xs font-mono tracking-widest text-gold-light/90 uppercase mb-5">
            {personalProfile.focus}
          </div>

          <h1
            className="hero-name font-serif font-medium tracking-tight text-softwhite-pure leading-[0.94] mb-5 drop-shadow-[0_6px_28px_rgba(3,14,9,0.75)]"
            style={{ fontSize: 'clamp(3.4rem, 8.5vw, 6.8rem)' }}
          >
            {personalProfile.name}
          </h1>

          <p className="hero-subtitle font-serif italic text-xl sm:text-2xl md:text-3xl text-sage-light/95 tracking-normal mb-5 drop-shadow-[0_3px_14px_rgba(3,14,9,0.75)]">
            {personalProfile.role}
          </p>

          <p className="hero-focus text-sm sm:text-base font-sans font-light text-softwhite-dim/95 leading-relaxed max-w-lg drop-shadow-[0_2px_12px_rgba(3,14,9,0.8)]">
            {personalProfile.heroIntro}
          </p>

        </div>
      </div>

      {/* Minimal Scroll Cue */}
      <div className="absolute bottom-8 left-6 right-6 sm:left-12 sm:right-12 md:left-20 md:right-20 lg:left-28 lg:right-28 z-10 flex items-center justify-between text-[11px] font-mono text-sage-muted/85 tracking-widest border-t border-sage/10 pt-4">

        <div className="flex items-center space-x-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-gold/80" />
          <span>SCROLL TO EXPLORE</span>
        </div>

        <span className="hidden md:inline">01 // HOME</span>

      </div>
    </section>
  );
}