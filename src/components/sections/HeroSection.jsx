import React, { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalProfile } from '../../data/portfolioData';
import { ArrowDown, ChevronRight, Terminal, Sparkles } from 'lucide-react';
import Hero3DExperience from '../canvas/Hero3DExperience';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ onEnterTunnel }) {
  const heroRef = useRef(null);
  const portraitFrameRef = useRef(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);

  // Subtle 3D mouse parallax on the portrait frame (controlled, elegant, no face occlusion)
  const handleMouseMove = useCallback((e) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = -(e.clientY / window.innerHeight) * 2 + 1;
    setPointer({ x, y });

    if (portraitFrameRef.current) {
      const tiltX = -y * 6; // gentle degrees
      const tiltY = x * 7;
      const transX = x * 10;
      const transY = -y * 8;
      portraitFrameRef.current.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translate3d(${transX}px, ${transY}px, 0)`;
    }
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  // Entrance and scroll animations with GSAP context
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      // Entrance timeline
      const tl = gsap.timeline({ delay: 0.15 });

      tl.fromTo(
        '.hero-telemetry',
        { opacity: 0, y: -14 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      )
        .fromTo(
          '.hero-text-content > *',
          { opacity: 0, x: -28 },
          { opacity: 1, x: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo(
          '.hero-portrait-stage',
          { opacity: 0, scale: 0.94, y: 30 },
          { opacity: 1, scale: 1, y: 0, duration: 1.0, ease: 'power3.out' },
          '-=0.6'
        );

      if (prefersReduced) return;

      // Scroll-driven transition into tunnel
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });

      gsap.to('.hero-text-content', {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '60% top',
          scrub: 0.8,
        },
        opacity: 0,
        y: -40,
        ease: 'power2.in',
      });

      gsap.to('.hero-portrait-stage', {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '60% top',
          scrub: 0.8,
        },
        opacity: 0,
        y: 50,
        scale: 0.95,
        ease: 'power2.in',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen w-full flex flex-col justify-between px-6 sm:px-12 md:px-16 lg:px-24 pt-24 sm:pt-28 pb-12 select-none overflow-hidden"
    >
      {/* Background 3D Architectural Scene (Frames, Depth, Volumetric Light, Micro-Dust) */}
      <Hero3DExperience scrollProgress={scrollProgress} pointer={pointer} />

      {/* Subtle Architectural Lighting & Vignette */}
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute top-1/3 right-1/4 w-[650px] h-[650px] rounded-full bg-gradient-to-br from-gold/10 via-silver/5 to-transparent blur-[140px] opacity-60" />
        <div className="absolute inset-0 tunnel-vignette pointer-events-none" />
      </div>

      {/* Layer 1: Top Telemetry Bar */}
      <div className="hero-telemetry relative z-20 w-full flex items-center justify-between border-b border-silver/10 pb-4 max-w-7xl mx-auto">
        <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full border border-silver/20 bg-graphite-card/70 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          <span className="text-[10px] sm:text-[11px] font-mono tracking-widest text-silver-light uppercase">
            ARCHITECTURAL SYSTEM // 2026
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

      {/* Layer 2: Main Split Editorial Content (Clean Separation: Text on Left, Portrait on Right) */}
      <div className="relative z-20 w-full max-w-7xl mx-auto my-auto py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* LEFT COLUMN: Name, Professional Title, Introduction & Actions (Approx 58% Width) */}
          <div className="hero-text-content lg:col-span-7 flex flex-col justify-center space-y-6">
            
            {/* Eyebrow Label */}
            <div className="flex items-center space-x-2.5 text-xs sm:text-sm font-mono tracking-mega text-gold uppercase">
              <Terminal className="w-4 h-4 text-gold flex-shrink-0" />
              <span>PORTFOLIO — CS UNDERGRADUATE // 2026</span>
            </div>

            {/* Name: VISMAYA S. (In warm ivory and champagne-gold, NEVER overlapping portrait) */}
            <h1 className="text-5xl sm:text-7xl xl:text-8xl font-sans font-extrabold tracking-tight text-[#F5F5F7] leading-[0.92]">
              VISMAYA <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-silver-light to-gold font-semibold">S.</span>
            </h1>

            {/* Professional Title: FULL STACK DEVELOPER | AI ENGINEERING */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm sm:text-base md:text-lg font-mono tracking-wider">
              <span className="px-3 py-1 rounded-md border border-gold/40 bg-gold/10 text-gold font-medium w-fit">
                FULL STACK DEVELOPER
              </span>
              <span className="hidden sm:inline text-silver/35">•</span>
              <span className="px-3 py-1 rounded-md border border-silver/20 bg-graphite-deep/60 text-silver-light font-medium w-fit">
                AI ENGINEERING
              </span>
            </div>

            {/* Description: Exact text requested */}
            <p className="text-base sm:text-lg text-softwhite-dim font-sans font-light leading-relaxed max-w-xl pt-1">
              Building intelligent applications through code, creativity and engineering.
            </p>

            {/* Institutional Subtitle */}
            <p className="text-xs sm:text-sm font-mono text-silver-muted tracking-wide">
              {personalProfile.education.degree} · {personalProfile.education.institution}
            </p>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={onEnterTunnel}
                className="group inline-flex items-center space-x-3 px-7 py-3.5 rounded-full border border-gold/70 bg-graphite-card/90 hover:bg-gold/25 text-softwhite hover:text-softwhite-pure transition-all duration-300 shadow-xl shadow-black/80 hover:border-gold hover:shadow-gold/10 active:scale-95 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
              >
                <span className="text-xs sm:text-sm font-mono tracking-widest uppercase font-medium">
                  EXPLORE PORTFOLIO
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

          {/* RIGHT COLUMN: Real Portrait in Architectural 3D Stage (Approx 42% Width) */}
          <div className="hero-portrait-stage lg:col-span-5 flex justify-center lg:justify-end">
            <div
              ref={portraitFrameRef}
              className="relative w-full max-w-[420px] transition-transform duration-200 ease-out will-change-transform"
            >
              {/* Soft Golden Ambient Halo behind portrait silhouette */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-t from-gold/20 via-gold/5 to-transparent blur-2xl -z-10" />

              {/* Architectural Backdrop Frame */}
              <div className="relative rounded-2xl p-2.5 sm:p-3 border border-silver/20 bg-graphite-card/80 backdrop-blur-xl shadow-2xl shadow-black/90 overflow-hidden">
                
                {/* Metallic Champagne-Gold Corner Accents */}
                <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-gold/80 pointer-events-none z-20" />
                <div className="absolute top-2 right-2 w-3.5 h-3.5 border-t-2 border-r-2 border-gold/80 pointer-events-none z-20" />
                <div className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b-2 border-l-2 border-gold/80 pointer-events-none z-20" />
                <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-gold/80 pointer-events-none z-20" />

                {/* Portrait Image Container: Bright, Clear, Natural Facial Features */}
                <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-gradient-to-b from-graphite-deep to-[#0A0A0E] border border-silver/10 flex items-end justify-center">
                  
                  {/* Subtle Top Studio Rim Light */}
                  <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-white/[0.08] to-transparent pointer-events-none z-10" />

                  {/* Real Portrait Photograph — Clean, Unobscured, Bright */}
                  <img
                    src={personalProfile.portraitCutout}
                    alt="Vismaya S. - Full Stack Developer & AI Engineering"
                    className="relative z-10 w-full h-full object-contain object-bottom scale-[1.03] transition-transform duration-500 ease-out hover:scale-105"
                    loading="eager"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = personalProfile.portrait;
                    }}
                  />
                </div>

                {/* Bottom Frame Telemetry Caption */}
                <div className="pt-3 px-2 flex items-center justify-between text-[11px] font-mono text-silver-muted">
                  <div className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                    <span className="text-gold font-medium uppercase">IDENTITY</span>
                  </div>
                  <span className="tracking-wider text-silver-light">VISMAYA S.</span>
                </div>
              </div>

              {/* Minimal Architectural Base Plinth Shadow */}
              <div className="w-4/5 mx-auto h-4 bg-black/80 blur-md rounded-full mt-2 -z-10" />
            </div>
          </div>

        </div>
      </div>

      {/* Layer 3: Bottom Scroll Prompt */}
      <div className="hero-telemetry relative z-20 w-full max-w-7xl mx-auto flex items-center justify-between text-xs font-mono text-silver-muted/70 tracking-widest border-t border-silver/10 pt-4">
        <div className="flex items-center space-x-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          <span>SCROLL TO ADVANCE ARCHITECTURAL TUNNEL</span>
        </div>
        <span className="hidden md:inline">00 // ENTRANCE DESTINATION</span>
      </div>
    </section>
  );
}