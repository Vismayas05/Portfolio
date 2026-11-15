import React from 'react';
import { experienceData } from '../../data/portfolioData';
import { Briefcase, HeartHandshake, Users, CheckCircle, Sparkles, Calendar } from 'lucide-react';

export default function ExperienceSection() {
  const getIcon = (idx) => {
    switch (idx) {
      case 0:
        return <Briefcase className="w-4 h-4 text-gold" />;
      case 1:
        return <HeartHandshake className="w-4 h-4 text-gold" />;
      default:
        return <Users className="w-4 h-4 text-gold" />;
    }
  };

  return (
    <section id="experience" className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20 z-10 bg-espresso-deep/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-gold/15 pb-8 gap-6">
          <div>
            <div className="inline-flex items-center space-x-2.5 px-3 py-1 rounded-full border border-gold/30 bg-espresso-dark/60 backdrop-blur-md mb-3">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span className="text-[11px] font-mono tracking-widest text-gold-light uppercase">
                SECTOR 05 // STEWARDSHIP & PRACTICUM
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-light text-ivory tracking-tight">
              Experience & <span className="italic font-serif text-gold-gradient">Leadership</span>
            </h2>
          </div>

          <p className="text-xs font-mono text-ivory-muted/70 max-w-md tracking-wider leading-relaxed">
            Professional full-stack internship, civic stewardship through NSS Unit 704, and campus technical leadership.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-8 mb-16">
          {experienceData.map((item, idx) => (
            <div
              key={idx}
              className="editorial-card editorial-card-hover rounded-2xl border border-gold/20 p-6 sm:p-8 md:p-10 relative overflow-hidden"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl border border-gold/30 bg-espresso flex items-center justify-center shrink-0 mt-1">
                    {getIcon(idx)}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-gold px-2.5 py-0.5 rounded-full border border-gold/25 bg-espresso">
                        {item.badge}
                      </span>
                      <span className="text-xs font-mono text-bronze-light">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-serif font-medium text-ivory-light">
                      {item.role}
                    </h3>
                    <div className="text-sm font-mono text-gold-light/90 mt-0.5">
                      {item.organization}
                    </div>
                  </div>
                </div>

                <div className="text-xs font-mono text-ivory-muted/60 pl-14 md:pl-0">
                  <span>ORBITAL LOG // 0{idx + 1}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm sm:text-base text-ivory-muted/90 font-sans font-light leading-relaxed mb-6 pl-0 md:pl-14">
                {item.description}
              </p>

              {/* Verified Highlights */}
              <div className="pl-0 md:pl-14 pt-4 border-t border-gold/10">
                <div className="text-[10px] font-mono uppercase tracking-wider text-gold mb-3">
                  KEY CONTRIBUTIONS & IMPACT
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {item.highlights.map((highlight, hIdx) => (
                    <div
                      key={hIdx}
                      className="p-3 rounded-xl border border-gold/15 bg-espresso/40 flex items-start space-x-2 text-xs text-ivory-muted/90 font-sans"
                    >
                      <CheckCircle className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Holistic Engineering Perspective Card */}
        <div className="p-8 rounded-2xl border border-gold/20 bg-gradient-to-r from-espresso-dark/80 via-espresso/50 to-espresso-dark/80 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="text-xs font-mono text-gold uppercase tracking-wider">
              BEYOND CODE // PHILOSOPHY
            </div>
            <h4 className="text-lg font-serif font-medium text-ivory-light">
              Collaborative Problem Solving & Social Consciousness
            </h4>
            <p className="text-xs text-ivory-muted max-w-2xl font-sans">
              True engineering excellence balances technical precision with ethical responsibility, transparent teamwork, and active civic participation.
            </p>
          </div>

          <div className="shrink-0">
            <span className="text-xs font-mono text-gold px-4 py-2 rounded-full border border-gold/30 bg-espresso">
              NSS UNIT 704 & TECH LEADERSHIP
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
