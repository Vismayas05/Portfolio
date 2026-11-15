import React, { useState } from 'react';
import { technicalSkills, internshipsAndLearning, leadershipAndActivities } from '../../data/portfolioData';
import { Sparkles, Terminal, Briefcase, Award, HeartHandshake, CheckCircle2 } from 'lucide-react';

export default function BeyondCodeSection() {
  const [activeTab, setActiveTab] = useState('skills');

  return (
    <section
      id="beyond"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 py-28"
    >
      <div className="max-w-6xl w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-gold/15 pb-6 gap-4">
          <div>
            <div className="inline-flex items-center space-x-2.5 px-3 py-1 rounded-full border border-gold/30 bg-espresso-dark/60 backdrop-blur-md mb-3">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span className="text-[11px] font-mono tracking-widest text-gold uppercase">
                SECTION 04 // BEYOND CODE
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-light text-ivory tracking-tight">
              Skills, Practicum & <span className="italic font-serif text-gold-gradient">Leadership</span>
            </h2>
          </div>

          <p className="text-xs font-mono text-ivory-muted/70 max-w-sm tracking-wider">
            Technical competencies, professional internship, applied learning experiences, and community stewardship.
          </p>
        </div>

        {/* Minimal Discipline Switcher */}
        <div role="tablist" aria-label="Beyond Code tabs" className="flex flex-wrap gap-3 mb-10">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'skills'}
            onClick={() => setActiveTab('skills')}
            className={`px-5 py-2.5 rounded-full text-xs font-mono tracking-wider transition-all duration-300 flex items-center space-x-2 border ${
              activeTab === 'skills'
                ? 'border-gold bg-gold/20 text-gold-light shadow-md'
                : 'border-gold/20 bg-espresso/50 hover:bg-espresso-light/40 text-ivory-muted hover:text-ivory'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>TECHNICAL SKILLS</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'experiences'}
            onClick={() => setActiveTab('experiences')}
            className={`px-5 py-2.5 rounded-full text-xs font-mono tracking-wider transition-all duration-300 flex items-center space-x-2 border ${
              activeTab === 'experiences'
                ? 'border-gold bg-gold/20 text-gold-light shadow-md'
                : 'border-gold/20 bg-espresso/50 hover:bg-espresso-light/40 text-ivory-muted hover:text-ivory'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>INTERNSHIP & LEARNING</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'leadership'}
            onClick={() => setActiveTab('leadership')}
            className={`px-5 py-2.5 rounded-full text-xs font-mono tracking-wider transition-all duration-300 flex items-center space-x-2 border ${
              activeTab === 'leadership'
                ? 'border-gold bg-gold/20 text-gold-light shadow-md'
                : 'border-gold/20 bg-espresso/50 hover:bg-espresso-light/40 text-ivory-muted hover:text-ivory'
            }`}
          >
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>LEADERSHIP & VOLUNTEERING</span>
          </button>
        </div>

        {/* Tab 1: Technical Skills */}
        {activeTab === 'skills' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
            {Object.entries(technicalSkills).map(([key, category]) => (
              <div
                key={key}
                className="editorial-card p-6 rounded-2xl border border-gold/20 space-y-3"
              >
                <div className="text-xs font-mono uppercase tracking-wider text-gold flex items-center space-x-2 border-b border-gold/10 pb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span>{category.category}</span>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs font-mono px-3 py-1 rounded-md border border-gold/15 bg-espresso text-ivory"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Internships & Learning Experiences */}
        {activeTab === 'experiences' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Real Internship */}
            <div className="editorial-card p-8 rounded-2xl border border-gold/30">
              <div className="text-xs font-mono text-gold uppercase tracking-wider mb-2">
                FULL-STACK ENGINEERING INTERNSHIP
              </div>
              {internshipsAndLearning.internships.map((intern, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-2xl font-serif font-medium text-ivory-light">
                      {intern.role}
                    </h3>
                    <span className="text-xs font-mono text-gold-light px-2.5 py-0.5 rounded-full border border-gold/30 bg-espresso">
                      {intern.grade} • {intern.duration}
                    </span>
                  </div>
                  <div className="text-sm font-mono text-bronze-light">
                    {intern.organization} • {intern.location}
                  </div>
                  <p className="text-sm text-ivory-muted/90 font-sans font-light leading-relaxed pt-2">
                    {intern.details}
                  </p>
                </div>
              ))}
            </div>

            {/* Learning Programs & Workshops */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {internshipsAndLearning.learningExperiences.map((item, idx) => (
                <div
                  key={idx}
                  className="editorial-card p-5 rounded-xl border border-gold/20 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-gold block mb-1">
                      {item.date}
                    </span>
                    <h4 className="text-base font-serif font-medium text-ivory mb-1">
                      {item.program}
                    </h4>
                    <p className="text-xs font-mono text-bronze-light mb-3">
                      {item.organization}
                    </p>
                    <p className="text-xs text-ivory-muted/80 font-sans leading-relaxed">
                      {item.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Leadership, Volunteering & Achievements */}
        {activeTab === 'leadership' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
            {leadershipAndActivities.map((act, idx) => (
              <div
                key={idx}
                className="editorial-card p-6 md:p-8 rounded-2xl border border-gold/25 space-y-3"
              >
                <div className="text-[10px] font-mono uppercase tracking-wider text-gold">
                  {act.category}
                </div>
                <h3 className="text-xl font-serif font-medium text-ivory-light">
                  {act.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {act.roles.map((r, rIdx) => (
                    <span
                      key={rIdx}
                      className="text-xs font-mono px-2.5 py-0.5 rounded-full border border-gold/20 bg-espresso text-gold-light"
                    >
                      {r}
                    </span>
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-ivory-muted/90 font-sans font-light leading-relaxed pt-1">
                  {act.details}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
