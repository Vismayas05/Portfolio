import React, { useState } from 'react';
import { personalProfile } from '../../data/portfolioData';
import { Mail, Linkedin, Github, Copy, Check, Send, Sparkles, Compass, ArrowUpRight, CheckCircle2 } from 'lucide-react';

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
      }, 6000);
    }, 700);
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full flex flex-col justify-between px-6 sm:px-12 md:px-20 lg:px-28 pt-28 pb-12"
    >
      <div className="max-w-6xl w-full my-auto">
        {/* Section Header */}
        <div className="mb-12 border-b border-gold/15 pb-6">
          <div className="inline-flex items-center space-x-2.5 px-3 py-1 rounded-full border border-gold/30 bg-espresso-dark/60 backdrop-blur-md mb-3">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span className="text-[11px] font-mono tracking-widest text-gold uppercase">
              SECTION 05 // CONTACT & COLLABORATION
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-light text-ivory tracking-tight">
            Initiate <span className="italic font-serif text-gold-gradient">Orbital Contact</span>
          </h2>
          <p className="text-sm font-sans text-ivory-muted/80 font-light mt-3 max-w-xl">
            Interested in discussing full-stack development, AI engineering, collaborative projects, or professional opportunities.
          </p>
        </div>

        {/* Minimal Grid: Direct Links & Transmission Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Verified Links */}
          <div className="lg:col-span-5 space-y-4">
            {/* LinkedIn */}
            <a
              href={personalProfile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-card p-5 rounded-2xl border border-gold/25 flex items-center justify-between group transition-all hover:border-gold"
            >
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-xl border border-gold/30 bg-espresso flex items-center justify-center text-gold">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-gold">
                    LINKEDIN PROFILE
                  </div>
                  <div className="text-base font-serif font-medium text-ivory-light group-hover:text-gold-light transition-colors">
                    Vismaya S
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-gold/70 group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* GitHub */}
            <a
              href={personalProfile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-card p-5 rounded-2xl border border-gold/25 flex items-center justify-between group transition-all hover:border-gold"
            >
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-xl border border-gold/30 bg-espresso flex items-center justify-center text-gold">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-gold">
                    GITHUB PROFILE
                  </div>
                  <div className="text-base font-serif font-medium text-ivory-light group-hover:text-gold-light transition-colors">
                    @Vismayas05
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-gold/70 group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* Email with One-Click Copy */}
            <div className="editorial-card p-5 rounded-2xl border border-gold/25 flex items-center justify-between">
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-xl border border-gold/30 bg-espresso flex items-center justify-center text-gold">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-gold">
                    ELECTRONIC MAIL
                  </div>
                  <div className="text-sm font-mono text-ivory-light">
                    {personalProfile.email}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-3.5 py-1.5 rounded-lg border border-gold/30 hover:border-gold bg-espresso hover:bg-gold/15 text-xs font-mono text-ivory flex items-center space-x-1.5 transition-colors"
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

          {/* Right Column: Direct Message Transmission Card */}
          <div className="lg:col-span-7">
            <div className="editorial-card p-8 rounded-2xl border border-gold/30 shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-gold mb-1">
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl border border-gold/20 bg-espresso-dark/60 text-ivory placeholder:text-ivory-muted/40 focus:outline-none focus:border-gold/80 transition-colors text-sm font-sans"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-gold mb-1">
                    Your Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-gold/20 bg-espresso-dark/60 text-ivory placeholder:text-ivory-muted/40 focus:outline-none focus:border-gold/80 transition-colors text-sm font-sans"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-gold mb-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share your inquiry or project scope..."
                    className="w-full px-4 py-3 rounded-xl border border-gold/20 bg-espresso-dark/60 text-ivory placeholder:text-ivory-muted/40 focus:outline-none focus:border-gold/80 transition-colors text-sm font-sans resize-none"
                  />
                </div>

                {transmitted && (
                  <div role="status" className="p-3 rounded-xl border border-gold/40 bg-espresso/90 text-xs font-mono text-gold-light flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                    <span>Message queued! Launching default email client.</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitted}
                  className="w-full py-4 rounded-xl border border-gold/50 bg-espresso/90 hover:bg-gold/20 text-ivory hover:text-gold-light transition-all font-mono text-xs uppercase tracking-widest font-medium flex items-center justify-center space-x-2"
                >
                  <Send className="w-4 h-4 text-gold" />
                  <span>TRANSMIT MESSAGE</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Footer */}
      <footer className="pt-10 border-t border-gold/15 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-ivory-muted/70">
        <div className="flex items-center space-x-3">
          <div className="w-7 h-7 rounded-full border border-gold/40 flex items-center justify-center bg-espresso">
            <span className="font-serif font-bold text-xs text-ivory">{personalProfile.monogram}</span>
          </div>
          <div>
            <span className="text-ivory font-medium">VISMAYA S</span>
            <span className="text-gold/60 ml-2">// {personalProfile.education.institution}</span>
          </div>
        </div>

        <div className="text-gold-light/80">
          Handcrafted Continuous 3D Cosmic Experience
        </div>
      </footer>
    </section>
  );
}
