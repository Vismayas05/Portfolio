import React, { useState } from 'react';
import { personalProfile } from '../../data/portfolioData';
import { Mail, Linkedin, Github, Copy, Check, Send, ArrowUp, Terminal, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Project Collaboration',
    message: '',
    honeypot: '', // Anti-spam honeypot
  });
  const [status, setStatus] = useState({ state: 'idle', message: '' }); // 'idle' | 'loading' | 'success' | 'error'

  const headerRef = useScrollReveal({ y: 24, duration: 0.7 });
  const linksRef = useScrollReveal({ selector: '.contact-link', y: 20, stagger: 0.08, start: 'top 85%' });
  const formRef = useScrollReveal({ y: 28, duration: 0.8, start: 'top 82%' });

  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  const handleCopy = () => {
    navigator.clipboard.writeText(personalProfile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const validateForm = () => {
    if (formData.honeypot) {
      // Spam detected via honeypot
      return false;
    }
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      setStatus({ state: 'error', message: 'Please enter a valid name (at least 2 characters).' });
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setStatus({ state: 'error', message: 'Please provide a valid email address.' });
      return false;
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setStatus({ state: 'error', message: 'Message must be at least 10 characters long.' });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status.state === 'loading') return;
    if (!validateForm()) return;

    setStatus({ state: 'loading', message: 'Transmitting message...' });

    // Mode A: Direct API submission via Web3Forms (if access key configured)
    if (web3FormsKey) {
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            name: formData.name.trim(),
            email: formData.email.trim(),
            subject: `[Portfolio Inquiry] ${formData.subject}: from ${formData.name.trim()}`,
            message: formData.message.trim(),
            from_name: 'Vismaya Portfolio Contact Form',
          }),
        });

        const result = await response.json();
        if (result.success) {
          setStatus({
            state: 'success',
            message: 'Inquiry transmitted successfully! I will respond promptly.',
          });
          setFormData({ name: '', email: '', subject: 'Project Collaboration', message: '', honeypot: '' });
          setTimeout(() => setStatus({ state: 'idle', message: '' }), 7000);
          return;
        } else {
          throw new Error(result.message || 'API delivery failure.');
        }
      } catch (err) {
        console.error('Email API submission error:', err);
        // Fall through to mailto fallback if API failed
        triggerMailtoFallback('API service unavailable. Opening your default mail client as fallback...');
        return;
      }
    }

    // Mode B: Standard verified mailto fallback (when API key is not configured)
    triggerMailtoFallback('Opening your email client with prefilled details...');
  };

  const triggerMailtoFallback = (noticeText) => {
    const subjectLine = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject} - ${formData.name.trim()}`);
    const bodyContent = encodeURIComponent(
      `Hello Vismaya,\n\n${formData.message.trim()}\n\nBest regards,\n${formData.name.trim()}\n(${formData.email.trim()})`
    );
    const mailtoUrl = `mailto:${personalProfile.email}?subject=${subjectLine}&body=${bodyContent}`;

    window.location.href = mailtoUrl;

    setStatus({
      state: 'success',
      message: noticeText || 'Email client opened with prefilled message.',
    });
    setTimeout(() => {
      setStatus({ state: 'idle', message: '' });
    }, 6000);
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full flex flex-col justify-between px-6 sm:px-12 md:px-20 lg:px-28 pt-28 pb-12"
    >
      <div className="max-w-6xl w-full mx-auto my-auto py-10">
        {/* Section Header */}
        <div ref={headerRef} className="mb-12 border-b border-silver/10 pb-6">
          <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full border border-silver/20 bg-graphite-card/60 backdrop-blur-md mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span className="text-[11px] font-mono tracking-widest text-silver-light uppercase">
              05 // GET IN TOUCH
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-sans font-black tracking-tight text-softwhite uppercase leading-tight mb-4">
            LET'S BUILD SOMETHING <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-silver-light to-gold">MEANINGFUL.</span>
          </h2>
          <p className="text-sm sm:text-base font-sans text-softwhite-muted font-light max-w-xl">
            Open for discussions on full-stack software development, AI engineering, collaborative research, and professional opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Verified Contact Links & Telemetry */}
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
                <svg
                  className="w-3.5 h-3.5 text-silver-muted group-hover:text-gold transition-colors"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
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
                <svg
                  className="w-3.5 h-3.5 text-silver-muted group-hover:text-gold transition-colors"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                </svg>
              </div>
            </a>

            {/* Email with Copy Feedback */}
            <div className="contact-link tunnel-panel p-5 rounded-2xl flex items-center justify-between">
              <div className="flex items-center space-x-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl border border-silver/15 bg-graphite-deep flex items-center justify-center text-gold flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-gold mb-0.5">PRIMARY EMAIL</div>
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
                className="w-8 h-8 rounded-lg border border-silver/15 hover:border-gold/50 bg-graphite-deep flex items-center justify-center text-silver-muted hover:text-softwhite transition-all flex-shrink-0 ml-3 active:scale-95"
                aria-label="Copy email to clipboard"
                title="Copy email to clipboard"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-gold" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Location & Institution Telemetry */}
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

          {/* Right: Direct Transmission Console */}
          <div ref={formRef} className="lg:col-span-7 tunnel-panel p-6 sm:p-8 rounded-2xl shadow-2xl">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-silver/10">
              <div className="flex items-center space-x-2 text-xs font-mono text-gold uppercase tracking-wider">
                <Terminal className="w-4 h-4 flex-shrink-0" />
                <span>DIRECT INQUIRY CONSOLE</span>
              </div>
              <span className="text-[10px] font-mono text-silver-muted">
                {web3FormsKey ? 'ENDPOINT: ACTIVE API' : 'ENDPOINT: DIRECT CLIENT'}
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Anti-spam honeypot (invisible to real users) */}
              <input
                type="text"
                name="botcheck"
                value={formData.honeypot}
                onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-silver-muted uppercase tracking-wider mb-1.5">
                    Your Name <span className="text-gold">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (status.state === 'error') setStatus({ state: 'idle', message: '' });
                    }}
                    placeholder="Enter full name"
                    className="w-full px-4 py-3 rounded-xl border border-silver/15 bg-graphite-deep text-sm font-sans text-softwhite placeholder:text-silver-muted/40 focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-silver-muted uppercase tracking-wider mb-1.5">
                    Your Email <span className="text-gold">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (status.state === 'error') setStatus({ state: 'idle', message: '' });
                    }}
                    placeholder="name@domain.com"
                    className="w-full px-4 py-3 rounded-xl border border-silver/15 bg-graphite-deep text-sm font-sans text-softwhite placeholder:text-silver-muted/40 focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-silver-muted uppercase tracking-wider mb-1.5">
                  Subject Category
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-silver/15 bg-graphite-deep text-sm font-sans text-softwhite focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30 transition-colors"
                >
                  <option value="Project Collaboration">Project Collaboration</option>
                  <option value="Full Stack Engineering">Full Stack Engineering Opportunity</option>
                  <option value="AI & Machine Learning">AI &amp; Machine Learning</option>
                  <option value="General Inquiry">General Professional Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-silver-muted uppercase tracking-wider mb-1.5">
                  Message Details <span className="text-gold">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (status.state === 'error') setStatus({ state: 'idle', message: '' });
                  }}
                  placeholder="Inquire about full-stack systems, AI workflows, collaboration, or opportunities..."
                  className="w-full px-4 py-3 rounded-xl border border-silver/15 bg-graphite-deep text-sm font-sans text-softwhite placeholder:text-silver-muted/40 focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30 transition-colors resize-none"
                />
              </div>

              {/* Status & Feedback Notifications */}
              {status.state === 'error' && (
                <div className="flex items-center space-x-2 text-xs font-mono text-red-400 bg-red-950/30 border border-red-500/20 px-3.5 py-2.5 rounded-xl">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.state === 'success' && (
                <div className="flex items-center space-x-2 text-xs font-mono text-gold bg-gold/10 border border-gold/30 px-3.5 py-2.5 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status.state === 'loading'}
                className="w-full inline-flex items-center justify-center space-x-2.5 px-6 py-3.5 rounded-xl border border-gold/60 bg-gold/15 hover:bg-gold/25 text-gold-shimmer hover:text-softwhite-pure text-xs font-mono tracking-widest uppercase font-medium transition-all duration-300 disabled:opacity-50 active:scale-[0.98] shadow-lg shadow-black/40"
              >
                {status.state === 'loading' ? (
                  <span>TRANSMITTING MESSAGE...</span>
                ) : (
                  <>
                    <span>TRANSMIT INQUIRY</span>
                    <Send className="w-3.5 h-3.5 flex-shrink-0" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Terminal Footer with Return to Top */}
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
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-silver/15 hover:border-gold/50 bg-graphite-card hover:bg-graphite-surface text-silver-light hover:text-gold transition-all duration-300 active:scale-95"
        >
          <span>RETURN TO TOP</span>
          <ArrowUp className="w-3.5 h-3.5 text-gold" />
        </button>
      </footer>
    </section>
  );
}
