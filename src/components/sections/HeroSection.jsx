import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { personalProfile } from '../../data/portfolioData';
import { ArrowDown, Terminal, ChevronRight } from 'lucide-react';

export default function HeroSection({ onEnterTunnel }) {
  const tagRef    = useRef(null);
  const h1Ref     = useRef(null);
  const subtitleRef = useRef(null);
  const introRef  = useRef(null);
  const ctaRef    = useRef(null);
  const footerRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const tl = gsap.timeline({ delay: 0.1 });

    // Animate hero elements in a staggered sequence on page load
    tl.fromTo(tagRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
    )
    .fromTo(h1Ref.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
      '-=0.3'
    )
    .fromTo(subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' },
      '-=0.4'
    )
    .fromTo(introRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
      '-=0.3'
    )
    .fromTo(ctaRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' },
      '-=0.25'
    )
    .fromTo(footerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5, ease: 'power2.out' },
      '-=0.1'
    );

    return () => { tl.kill(); };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between px-6 sm:px-12 md:px-20 lg:px-28 pt-28 sm:pt-36 pb-12 select-none"
    >
      {/* Top Telemetry Bar */}
      <div ref={tagRef} className="flex items-center justify-between border-b border-silver/10 pb-4" style={{ opacity: 0 }}>
        <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full border border-silver/20 bg-graphite-card/60 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          <span className="text-[11px] font-mono tracking-widest text-silver-light uppercase">
            CINEMATIC TUNNEL // 2026
          </span>
        </div>

        <div className="hidden sm:flex items-center space-x-3 text-xs font-mono text-silver-muted tracking-wider">
          <span className="text-gold/80">{personalProfile.status}</span>
          <span className="text-silver/30">•</span>
          <span>{personalProfile.coordinates}</span>
        </div>
      </div>

      {/* Main Central Typography */}
      <div className="my-auto max-w-5xl py-10">
        {/* Eyebrow */}
        <div ref={tagRef} className="flex items-center space-x-2.5 text-xs sm:text-sm font-mono tracking-mega text-gold uppercase mb-5" style={{ opacity: 0 }}>
          <Terminal className="w-3.5 h-3.5 flex-shrink-0" />
          <span>PORTFOLIO — CS UNDERGRADUATE // 2026</span>
        </div>

        {/* Hero Headline: VISMAYA S */}
        <h1
          ref={h1Ref}
          className="font-sans font-extralight tracking-tight text-softwhite leading-[0.90] mb-6"
          style={{ opacity: 0, fontSize: 'clamp(3.5rem, 12vw, 9rem)' }}
        >
          <span className="inline-block hover:text-gold transition-colors duration-500 cursor-default">VIS</span>
          <span className="text-silver-gold font-serif font-light italic ml-4 sm:ml-6 inline-block">MAYA</span>
          <span className="text-gold/80 font-light">.</span>
        </h1>

        {/* Role & Focus */}
        <div
          ref={subtitleRef}
          className="flex flex-wrap items-center gap-3 text-sm sm:text-base md:text-lg font-mono text-softwhite-dim mb-6 tracking-wide"
          style={{ opacity: 0 }}
        >
          <span className="text-gold font-medium">{personalProfile.role}</span>
          <span className="text-silver/35">•</span>
          <span className="text-silver-light">{personalProfile.focus}</span>
        </div>

        {/* Introduction */}
        <p
          ref={introRef}
          className="text-sm sm:text-base text-softwhite-muted font-sans font-light leading-relaxed max-w-2xl mb-10"
          style={{ opacity: 0 }}
        >
          Pursuing {personalProfile.education.degree} at {personalProfile.education.institution} ({personalProfile.education.year}).
          Building full-stack systems, exploring generative AI, and crafting thoughtful digital experiences.
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-wrap items-center gap-4" style={{ opacity: 0 }}>
          <button
            onClick={onEnterTunnel}
            className="group inline-flex items-center space-x-3 px-7 py-3.5 rounded-full border border-gold/55 bg-graphite-card/80 hover:bg-gold/20 text-softwhite hover:text-softwhite-pure transition-all duration-300 shadow-xl shadow-black/60 hover:border-gold active:scale-95 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
          >
            <span className="text-xs sm:text-sm font-mono tracking-widest uppercase font-medium">ENTER TUNNEL</span>
            <ArrowDown className="w-4 h-4 text-gold group-hover:translate-y-1 transition-transform duration-300" />
          </button>

          <a
            href="#projects"
            className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-full border border-silver/20 hover:border-silver/40 bg-graphite-deep/40 text-silver-light hover:text-softwhite text-xs sm:text-sm font-mono tracking-wider transition-all duration-300"
          >
            <span>VIEW PROJECTS</span>
            <ChevronRight className="w-3.5 h-3.5 text-silver-muted" />
          </a>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div
        ref={footerRef}
        className="flex items-center justify-between text-xs font-mono text-silver-muted/60 tracking-widest border-t border-silver/10 pt-4"
        style={{ opacity: 0 }}
      >
        <div className="flex items-center space-x-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-silver-muted/40 animate-pulse" />
          <span>SCROLL TO ADVANCE TUNNEL CAMERA</span>
        </div>
        <span className="hidden md:inline">00 // ENTRANCE</span>
      </div>
    </section>
  );
}
