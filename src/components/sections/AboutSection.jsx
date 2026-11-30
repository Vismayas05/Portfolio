import React from 'react';
import { personalProfile } from '../../data/portfolioData';
import { GraduationCap, Code2, Compass, ShieldCheck } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function AboutSection() {
  const headerRef = useScrollReveal({ y: 24, duration: 0.7 });
  const bioRef = useScrollReveal({ selector: '.bio-para', y: 24, stagger: 0.12, start: 'top 85%' });
  const statsRef = useScrollReveal({ selector: '.profile-card', y: 20, stagger: 0.1, start: 'top 85%' });

  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 py-28 select-none"
    >
      <div className="max-w-6xl w-full mx-auto">
        {/* Section Header */}
        <div ref={headerRef} className="mb-14 border-b border-silver/10 pb-6">
          <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full border border-silver/20 bg-graphite-card/60 backdrop-blur-md mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span className="text-[11px] font-mono tracking-widest text-silver-light uppercase font-medium">
              01 // ARCHITECTURAL DOSSIER &amp; PROFILE
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-sans font-light text-softwhite tracking-tight">
              Engineering <span className="font-serif italic text-gold font-normal">Philosophy</span>
            </h2>
            <p className="text-xs font-mono text-silver-muted tracking-wider max-w-xs">
              Systems architecture, intelligent models, and student leadership in harmony.
            </p>
          </div>
        </div>

        {/* Expansive Editorial Grid (Zero Repeated Portrait Card) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Main Narrative Dossier (7 Cols) */}
          <div ref={bioRef} className="lg:col-span-7 space-y-6">
            <div className="tunnel-panel p-8 sm:p-10 rounded-2xl space-y-6 shadow-2xl">
              <p className="bio-para text-lg sm:text-xl text-[#F5F5F7] font-serif font-light leading-relaxed">
                "I am a Computer Science and Engineering student exploring the convergence of full-stack software architecture and generative artificial intelligence."
              </p>

              <div className="space-y-4 text-sm sm:text-base text-softwhite-dim font-sans font-light leading-relaxed">
                <p className="bio-para">
                  My development work centers around full-stack web applications, investigating how responsive client interfaces communicate with robust backends and databases. Simultaneously, I am exploring generative AI patterns, including retrieval-augmented generation (RAG) and LLM application workflows.
                </p>
                <p className="bio-para">
                  I value writing clean code, solving structural engineering problems, and actively participating in student technical communities and leadership initiatives.
                </p>
              </div>

              {/* Core Tenets */}
              <div className="pt-6 border-t border-silver/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                <div className="flex items-center space-x-2 text-silver-light">
                  <ShieldCheck className="w-4 h-4 text-gold flex-shrink-0" />
                  <span>CLEAN ARCHITECTURAL PATTERNS</span>
                </div>
                <div className="flex items-center space-x-2 text-silver-light">
                  <Compass className="w-4 h-4 text-gold flex-shrink-0" />
                  <span>AUTHENTIC APPLIED LEARNING</span>
                </div>
              </div>
            </div>
          </div>

          {/* Academic & Competency Pillars (5 Cols) */}
          <div ref={statsRef} className="lg:col-span-5 space-y-6">
            
            {/* Academic Foundation Card */}
            <div className="profile-card tunnel-panel p-7 rounded-2xl border-l-2 border-l-gold space-y-3">
              <div className="flex items-center space-x-2 text-xs font-mono text-gold uppercase tracking-wider">
                <GraduationCap className="w-4 h-4 text-gold" />
                <span>ACADEMIC FOUNDATION</span>
              </div>
              <h3 className="text-base sm:text-lg font-medium text-softwhite">
                {personalProfile.education.degree}
              </h3>
              <p className="text-sm font-mono text-silver-light">
                {personalProfile.education.institution}
              </p>
              <div className="text-xs font-mono text-silver-muted pt-2 border-t border-silver/10 flex justify-between">
                <span>{personalProfile.education.year}</span>
                <span>{personalProfile.education.location}</span>
              </div>
            </div>

            {/* Core Exploration Vectors Card */}
            <div className="profile-card tunnel-panel p-7 rounded-2xl border-l-2 border-l-silver/40 space-y-4">
              <div className="flex items-center space-x-2 text-xs font-mono text-silver-light uppercase tracking-wider">
                <Code2 className="w-4 h-4 text-gold" />
                <span>CORE ENGINEERING VECTORS</span>
              </div>
              <ul className="space-y-2.5">
                {personalProfile.interests.map((item, idx) => (
                  <li key={idx} className="flex items-center space-x-3 text-xs sm:text-sm text-silver-light">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold/80 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Location & Status Telemetry Card */}
            <div className="profile-card tunnel-panel p-5 rounded-2xl flex items-center justify-between text-xs font-mono text-silver-muted">
              <div>
                <div className="text-[10px] uppercase text-gold tracking-wider mb-0.5">LOCATION COORDINATES</div>
                <div className="text-silver-light font-medium">{personalProfile.coordinates}</div>
              </div>
              <div className="w-2.5 h-2.5 rounded-full bg-gold/70 animate-pulse" />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}