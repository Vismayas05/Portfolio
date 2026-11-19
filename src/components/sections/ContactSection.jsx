import React, { useState } from 'react';
import { personalProfile } from '../../data/portfolioData';
import { Mail, Linkedin, Github, Copy, Check, Send, ArrowUp, Terminal } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function ContactSection() {
  const [copied, setCopied]     = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted]   = useState(false);

  const headerRef = useScrollReveal({ y: 24, duration: 0.7 });
  const linksRef  = useScrollReveal({ selector: '.contact-link', y: 20, stagger: 0.1, start: 'top 84%' });
  const formRef   = useScrollReveal({ y: 32, duration: 0.8, start: 'top 82%' });

  const handleCopy = () => {
    navigator.clipboard.writeText(personalProfile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      const url = `mailto:${personalProfile.email}?subject=Portfolio Inquiry from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message)}`;
      window.location.href = url;
      setTimeout(() => {
        setFormData({ name: '', email: '', message: '' });
        setSubmitted(false);
      }, 6000);
    }, 650);
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full flex flex-col justify-between px-6 sm:px-12 md:px-20 lg:px-28 pt-28 pb-12"
    >
      <div className="max-w-6xl w-full mx-auto my-auto py-10">

        {/* Section Header */}
        <div ref={headerRef} className="mb-12 border-b border-silver/10 pb-6">
          <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full border border-silver/20 bg-graphite-card/60 backdrop-blur-md mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span className="text-[11px] font-mono tracking-widest text-silver-light uppercase">
              05 // GATEWAY TERMINUS & CONTACT
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-sans font-light text-softwhite tracking-tight">
            Connect at the{' '}
            <span className="font-serif italic text-silver-gold">Terminus</span>
          </h2>
          <p className="text-sm font-sans text-softwhite-muted font-light mt-3 max-w-xl">
            Open for discussions on full-stack software, AI engineering, collaborative projects, and professional opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left: Verified Contact Links */}
          <div ref={linksRef} className="lg:col-span-5 space-y-4">

            {/* LinkedIn */}
            <a
              href={personalProfile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link tunnel-panel tunnel-panel-hover p-5 rounded-2xl flex items-center justify-between group"
            >
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-xl border border-silver/15 bg-graphite-deep flex items-center justify-center text-gold">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-gold mb-0.5">LINKEDIN</div>
                  <div className="text-sm font-medium text-softwhite group-hover:text-gold-shimmer transition-colors">
                    Vismaya S
                  </div>
                </div>
              </div>
              <div className="w-7 h-7 rounded-lg border border-silver/15 bg-graphite-deep flex items-center justify-center group-hover:border-gold/50 transition-colors">
                <svg className="w-3.5 h-3.5 text-silver-muted group-hover:text-gold transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                </svg>
              </div>
            </a>

            {/* GitHub */}
            <a
              href={personalProfile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link tunnel-panel tunnel-panel-hover p-5 rounded-2xl flex items-center justify-between group"
            >
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-xl border border-silver/15 bg-graphite-deep flex items-center justify-center text-gold">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-gold mb-0.5">GITHUB</div>
                  <div className="text-sm font-medium text-softwhite group-hover:text-gold-shimmer transition-colors">
                    @Vismayas05
                  </div>
                </div>
              </div>
              <div className="w-7 h-7 rounded-lg border border-silver/15 bg-graphite-deep flex items-center justify-center group-hover:border-gold/50 transition-colors">
                <svg className="w-3.5 h-3.5 text-silver-muted group-hover:text-gold transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                </svg>
              </div>
            </a>

            {/* Email with copy */}
            <div className="contact-link tunnel-panel p-5 rounded-2xl flex items-center justify-between">
              <div className="flex items-center space-x-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl border border-silver/15 bg-graphite-deep flex items-center justify-center text-gold flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-gold mb-0.5">EMAIL</div>
                  <a
                    href={`mailto:${personalProfile.email}`}
                    className="text-sm font-mono text-softwhite hover:text-gold-shimmer transition-colors truncate block"
                  >
                    {personalProfile.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="w-8 h-8 rounded-lg border border-silver/15 hover:border-gold/50 bg-graphite-deep flex items-center justify-center text-silver-muted hover:text-softwhite transition-all flex-shrink-0 ml-3"
                aria-label="Copy email"
                title="Copy email"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-gold" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Location Telemetry */}
            <div className="contact-link tunnel-panel p-5 rounded-2xl text-xs font-mono space-y-2.5">
              <div className="flex items-center justify-between text-silver-muted">
                <span>LOCATION</span>
                <span className="text-softwhite">KERALA, INDIA</span>
              </div>
              <div className="flex items-center justify-between text-silver-muted">
                <span>COORDINATES</span>
                <span className="text-gold">8.89° N, 76.61° E</span>
              </div>
              <div className="flex items-center justify-between text-silver-muted">
                <span>INSTITUTION</span>
                <span className="text-silver-light text-right">TRAVANCORE ENG. COLLEGE</span>
              </div>
              <div className="flex items-center justify-between text-silver-muted">
                <span>STATUS</span>
                <span className="text-silver-light">3RD YEAR CS UNDERGRADUATE</span>
              </div>
            </div>
          </div>

          {/* Right: Message Console */}
          <div ref={formRef} className="lg:col-span-7 tunnel-panel p-6 sm:p-8 rounded-2xl">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-silver/10">
              <div className="flex items-center space-x-2 text-xs font-mono text-gold uppercase tracking-wider">
                <Terminal className="w-4 h-4" />
                <span>DIRECT INQUIRY CONSOLE</span>
              </div>
              <span className="text-[10px] font-mono text-silver-muted">
                {submitted ? 'TRANSMITTED' : 'READY'}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-silver-muted uppercase tracking-wider mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-xl border border-silver/15 bg-graphite-deep text-sm font-sans text-softwhite placeholder:text-silver-muted/40 focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-silver-muted uppercase tracking-wider mb-1.5">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@organization.com"
                  className="w-full px-4 py-3 rounded-xl border border-silver/15 bg-graphite-deep text-sm font-sans text-softwhite placeholder:text-silver-muted/40 focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-silver-muted uppercase tracking-wider mb-1.5">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Inquire about full-stack engineering, AI projects, collaborations, or opportunities..."
                  className="w-full px-4 py-3 rounded-xl border border-silver/15 bg-graphite-deep text-sm font-sans text-softwhite placeholder:text-silver-muted/40 focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting || submitted}
                className="w-full inline-flex items-center justify-center space-x-2.5 px-6 py-3.5 rounded-xl border border-gold/60 bg-gold/15 hover:bg-gold/25 text-gold-shimmer hover:text-softwhite-pure text-xs font-mono tracking-widest uppercase font-medium transition-all duration-300 disabled:opacity-50 active:scale-[0.98]"
              >
                {submitting ? (
                  <span>TRANSMITTING...</span>
                ) : submitted ? (
                  <span className="text-gold">MESSAGE DISPATCHED — CHECK EMAIL CLIENT</span>
                ) : (
                  <>
                    <span>TRANSMIT INQUIRY</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full max-w-6xl mx-auto border-t border-silver/10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-silver-muted gap-4">
        <div className="flex items-center space-x-3 flex-wrap gap-y-1">
          <span className="text-softwhite font-medium">VISMAYA S.</span>
          <span className="text-silver/30">•</span>
          <span>CINEMATIC TUNNEL PORTFOLIO</span>
          <span className="text-silver/30">•</span>
          <span>© 2026</span>
        </div>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-silver/15 hover:border-gold/50 bg-graphite-card hover:bg-graphite-surface text-silver-light hover:text-gold transition-all duration-300"
        >
          <span>RETURN TO TOP</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </footer>
    </section>
  );
}
