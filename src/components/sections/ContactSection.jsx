import React, { useState } from 'react';
import { personalInfo } from '../../data/portfolioData';
import ContactCanvas from '../canvas/ContactCanvas';
import { Mail, Linkedin, Github, Copy, Check, Send, Sparkles, Orbit, Compass, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [transmissionSuccess, setTransmissionSuccess] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    
    setTimeout(() => {
      setSubmitted(false);
      setTransmissionSuccess(true);
      const mailtoUrl = `mailto:${personalInfo.email}?subject=Collaboration Inquiry from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message)}`;
      window.location.href = mailtoUrl;

      setTimeout(() => {
        setFormData({ name: '', email: '', message: '' });
        setTransmissionSuccess(false);
      }, 6000);
    }, 800);
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20 z-10">
      {/* Background radial glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gold/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-gold/15 pb-8 gap-6">
          <div>
            <div className="inline-flex items-center space-x-2.5 px-3 py-1 rounded-full border border-gold/30 bg-espresso-dark/60 backdrop-blur-md mb-3">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span className="text-[11px] font-mono tracking-widest text-gold-light uppercase">
                SECTOR 06 // CELESTIAL COMMUNION
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-light text-ivory tracking-tight">
              Initiate <span className="italic font-serif text-gold-gradient">Orbital Contact</span>
            </h2>
          </div>

          <p className="text-xs font-mono text-ivory-muted/70 max-w-md tracking-wider leading-relaxed">
            Open for full-stack engineering roles, AI technology exploration, and collaborative architectural projects.
          </p>
        </div>

        {/* Contact Matrix Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          {/* Left Column: Direct Links & 3D Celestial Singularity */}
          <div className="lg:col-span-5 space-y-6">
            {/* 3D Singularity Canvas Card */}
            <div className="w-full relative rounded-2xl border border-gold/25 bg-espresso-dark/50 backdrop-blur-md p-4 overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between text-[10px] font-mono text-gold/80 px-2 py-1 border-b border-gold/10">
                <span>GRAVITATIONAL PORTAL // HARMONIC LOCK</span>
                <span>ONLINE</span>
              </div>

              <ContactCanvas />

              <div className="w-full text-center py-2 border-t border-gold/10 text-[11px] font-mono text-ivory-muted/70">
                Direct Telemetry to {personalInfo.name}
              </div>
            </div>

            {/* Social Connection Cards */}
            <div className="space-y-3">
              {/* LinkedIn */}
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile for Vismaya S (opens in a new tab)"
                className="editorial-card editorial-card-hover p-4 rounded-xl border border-gold/20 flex items-center justify-between group focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
              >
                <div className="flex items-center space-x-3.5">
                  <div className="w-9 h-9 rounded-lg border border-gold/30 bg-espresso flex items-center justify-center text-gold group-hover:scale-105 transition-transform">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-gold uppercase tracking-wider">
                      PROFESSIONAL NETWORK
                    </div>
                    <div className="text-sm font-serif font-medium text-ivory-light group-hover:text-gold-light transition-colors">
                      LinkedIn // Vismaya S
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gold/70 group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              {/* GitHub */}
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile for Vismayas05 (opens in a new tab)"
                className="editorial-card editorial-card-hover p-4 rounded-xl border border-gold/20 flex items-center justify-between group focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
              >
                <div className="flex items-center space-x-3.5">
                  <div className="w-9 h-9 rounded-lg border border-gold/30 bg-espresso flex items-center justify-center text-gold group-hover:scale-105 transition-transform">
                    <Github className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-gold uppercase tracking-wider">
                      CODE REPOSITORY
                    </div>
                    <div className="text-sm font-serif font-medium text-ivory-light group-hover:text-gold-light transition-colors">
                      GitHub // @Vismayas05
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gold/70 group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              {/* Email One-Click Copy */}
              <div className="editorial-card p-4 rounded-xl border border-gold/20 flex items-center justify-between">
                <div className="flex items-center space-x-3.5">
                  <div className="w-9 h-9 rounded-lg border border-gold/30 bg-espresso flex items-center justify-center text-gold">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-gold uppercase tracking-wider">
                      ELECTRONIC MAIL
                    </div>
                    <div className="text-sm font-mono text-ivory-light">
                      {personalInfo.email}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-lg border border-gold/30 hover:border-gold bg-espresso hover:bg-gold/15 text-xs font-mono text-ivory flex items-center space-x-1.5 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                  title="Copy email to clipboard"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-gold" />
                      <span className="text-gold">COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-gold/80" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Message Transmission Card */}
          <div className="lg:col-span-7">
            <div className="editorial-card p-6 sm:p-8 md:p-10 rounded-2xl border border-gold/30 shadow-2xl relative">
              <div className="border-b border-gold/15 pb-4 mb-6">
                <div className="text-[10px] font-mono text-gold uppercase tracking-wider">
                  TRANSMISSION CONSOLE
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-medium text-ivory-light">
                  Send a Direct Message
                </h3>
                <p className="text-xs text-ivory-muted mt-1 font-sans">
                  Whether you have a full-stack opportunity, AI research inquiry, or technical collaboration in mind.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-[11px] font-mono uppercase tracking-wider text-gold mb-1.5">
                    Your Name / Identity
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Mercer"
                    className="w-full px-4 py-3 rounded-xl border border-gold/20 bg-espresso-dark/60 text-ivory placeholder:text-ivory-muted/40 focus:outline-none focus:border-gold/80 transition-colors font-sans text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-[11px] font-mono uppercase tracking-wider text-gold mb-1.5">
                    Your Email Coordinates
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-gold/20 bg-espresso-dark/60 text-ivory placeholder:text-ivory-muted/40 focus:outline-none focus:border-gold/80 transition-colors font-sans text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-[11px] font-mono uppercase tracking-wider text-gold mb-1.5">
                    Project Telemetry / Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Detail your inquiry, project scope, or opportunity..."
                    className="w-full px-4 py-3 rounded-xl border border-gold/20 bg-espresso-dark/60 text-ivory placeholder:text-ivory-muted/40 focus:outline-none focus:border-gold/80 transition-colors font-sans text-sm resize-none"
                  />
                </div>

                {transmissionSuccess && (
                  <div role="status" aria-live="polite" className="p-3.5 rounded-xl border border-gold/40 bg-espresso/90 text-xs font-mono text-gold-light flex items-center space-x-2 animate-fadeIn">
                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                    <span>Transmission queued! Opening your email client to complete dispatch.</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitted}
                  className="w-full py-4 rounded-xl border border-gold/50 bg-espresso/90 hover:bg-gold/20 text-ivory hover:text-gold-light transition-all duration-300 font-mono text-xs uppercase tracking-widest font-medium flex items-center justify-center space-x-2 shadow-lg focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                >
                  {submitted ? (
                    <>
                      <Check className="w-4 h-4 text-gold" />
                      <span>TRANSMITTING MESSAGE...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-gold" />
                      <span>TRANSMIT TO ORBIT</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Celestial Editorial Footer */}
        <footer className="pt-12 border-t border-gold/15 flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-mono text-ivory-muted/70">
          <div className="flex items-center space-x-3">
            <div className="w-7 h-7 rounded-full border border-gold/40 flex items-center justify-center bg-espresso">
              <span className="font-serif font-bold text-xs text-ivory">VS</span>
            </div>
            <div>
              <span className="text-ivory font-medium">VISMAYA ORBIT</span>
              <span className="text-gold/60 ml-2">// SYSTEM EDITION 2026</span>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-center md:text-left">
            <Compass className="w-3.5 h-3.5 text-gold" />
            <span>TRAVANCORE ENGINEERING COLLEGE • KERALA, IN</span>
          </div>

          <div className="text-gold-light/80 text-center md:text-right">
            Handcrafted with Three.js & Editorial Rigor
          </div>
        </footer>
      </div>
    </section>
  );
}
