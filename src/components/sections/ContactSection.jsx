import React, { useState } from 'react';
import { personalProfile } from '../../data/portfolioData';
import { Mail, Linkedin, Github, Copy, Check, Send, ArrowUp, ArrowUpRight, Terminal } from 'lucide-react';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [transmitted, setTransmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalProfile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setTransmitted(true);
      const mailtoUrl = `mailto:${personalProfile.email}?subject=Inquiry from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message)}`;
      window.location.href = mailtoUrl;
      setTimeout(() => {
        setFormData({ name: '', email: '', message: '' });
        setTransmitted(false);
      }, 5000);
    }, 600);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full flex flex-col justify-between px-6 sm:px-12 md:px-20 lg:px-28 pt-28 pb-12 select-none"
    >
      <div className="max-w-6xl w-full mx-auto my-auto py-10">
        {/* Section Header */}
        <div className="mb-12 border-b border-silver/10 pb-6">
          <div className="inline-flex items-center space-x-2.5 px-3 py-1 rounded-full border border-silver/20 bg-graphite-card/60 backdrop-blur-md mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span className="text-[11px] font-mono tracking-widest text-silver-light uppercase">
              DESTINATION 05 // TUNNEL GATEWAY & CONTACT
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-sans font-light text-softwhite tracking-tight">
            Connect at the <span className="font-serif italic text-silver-gold">Terminus</span>
          </h2>
          <p className="text-sm font-sans text-softwhite-muted font-light mt-3 max-w-xl">
            Open for discussions regarding full-stack software development, AI engineering, collaborative projects, or professional opportunities.
          </p>
        </div>

        {/* Minimal Grid: Direct Verified Links & Transmission Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Verified Links */}
          <div className="lg:col-span-5 space-y-4">
            {/* LinkedIn */}
            <a
              href={personalProfile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="tunnel-panel p-5 rounded-2xl flex items-center justify-between group transition-all hover:border-gold/50"
            >
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-xl border border-silver/15 bg-graphite-deep flex items-center justify-center text-gold">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-gold">
                    LINKEDIN PROFILE
                  </div>
                  <div className="text-base font-medium text-softwhite group-hover:text-gold-shimmer transition-colors">
                    Vismaya S
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-silver-muted group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* GitHub */}
            <a
              href={personalProfile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="tunnel-panel p-5 rounded-2xl flex items-center justify-between group transition-all hover:border-gold/50"
            >
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-xl border border-silver/15 bg-graphite-deep flex items-center justify-center text-gold">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-gold">
                    GITHUB REPOSITORY
                  </div>
                  <div className="text-base font-medium text-softwhite group-hover:text-gold-shimmer transition-colors">
                    @Vismayas05
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-silver-muted group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* Direct Email with Quick Copy */}
            <div className="tunnel-panel p-5 rounded-2xl flex items-center justify-between">
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-xl border border-silver/15 bg-graphite-deep flex items-center justify-center text-gold">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-gold">
                    PRIMARY EMAIL
                  </div>
                  <a
                    href={`mailto:${personalProfile.email}`}
                    className="text-sm sm:text-base font-mono text-softwhite hover:text-gold-shimmer transition-colors"
                  >
                    {personalProfile.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-2.5 rounded-lg border border-silver/15 hover:border-gold/50 bg-graphite-deep/80 hover:bg-graphite-surface text-silver-muted hover:text-softwhite transition-all"
                title="Copy email to clipboard"
                aria-label="Copy email address"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-gold" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Location & Status Telemetry Card */}
            <div className="tunnel-panel p-5 rounded-2xl text-xs font-mono space-y-2 text-silver-muted">
              <div className="flex items-center justify-between">
                <span>LOCATION:</span>
                <span className="text-softwhite">KERALA, INDIA</span>
              </div>
              <div className="flex items-center justify-between">
                <span>COORDINATES:</span>
                <span className="text-gold">8.89° N, 76.61° E</span>
              </div>
              <div className="flex items-center justify-between">
                <span>ACADEMIC STATUS:</span>
                <span className="text-silver-light">TRAVANCORE ENG. COLLEGE (3RD YEAR)</span>
              </div>
            </div>
          </div>

          {/* Right Column: Transmission Console */}
          <div className="lg:col-span-7 tunnel-panel p-6 sm:p-8 rounded-2xl">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-silver/10">
              <div className="flex items-center space-x-2 text-xs font-mono text-gold uppercase tracking-wider">
                <Terminal className="w-4 h-4" />
                <span>DIRECT INQUIRY CONSOLE</span>
              </div>
              <span className="text-[10px] font-mono text-silver-muted">STATUS: READY</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-silver-muted uppercase mb-1.5 tracking-wider">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-xl border border-silver/15 bg-graphite-deep text-sm font-sans text-softwhite placeholder:text-silver-muted/50 focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/40 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-silver-muted uppercase mb-1.5 tracking-wider">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@organization.com"
                  className="w-full px-4 py-3 rounded-xl border border-silver/15 bg-graphite-deep text-sm font-sans text-softwhite placeholder:text-silver-muted/50 focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/40 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-silver-muted uppercase mb-1.5 tracking-wider">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Inquire about full-stack engineering, project collaborations, or opportunities..."
                  className="w-full px-4 py-3 rounded-xl border border-silver/15 bg-graphite-deep text-sm font-sans text-softwhite placeholder:text-silver-muted/50 focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/40 transition-colors resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitted || transmitted}
                  className="w-full inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl border border-gold/60 bg-gold/15 hover:bg-gold/25 text-gold-shimmer hover:text-softwhite text-xs font-mono tracking-widest uppercase transition-all duration-300 font-medium disabled:opacity-50"
                >
                  {submitted ? (
                    <span>DISPATCHING...</span>
                  ) : transmitted ? (
                    <span className="text-gold">MESSAGE DISPATCHED VIA EMAIL CLIENT</span>
                  ) : (
                    <>
                      <span>TRANSMIT INQUIRY</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Terminal Footer with Return to Top */}
      <footer className="w-full max-w-6xl mx-auto border-t border-silver/10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-silver-muted gap-4">
        <div className="flex items-center space-x-3">
          <span className="text-softwhite">VISMAYA S.</span>
          <span>•</span>
          <span>MINIMAL CINEMATIC TUNNEL</span>
          <span>•</span>
          <span>© 2026</span>
        </div>

        <button
          onClick={scrollToTop}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-silver/15 hover:border-gold/50 bg-graphite-card hover:bg-graphite-surface text-silver-light hover:text-gold transition-all"
        >
          <span>RETURN TO TOP</span>
          <ArrowUp className="w-3.5 h-3.5 text-gold" />
        </button>
      </footer>
    </section>
  );
}
