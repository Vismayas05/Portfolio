import React, { useState } from 'react';
import { personalProfile } from '../../data/portfolioData';
import {
  Mail,
  Linkedin,
  Github,
  Copy,
  Check,
  Send,
  ArrowUp,
  Terminal,
  AlertCircle,
  CheckCircle2,
  Download,
  FileText
} from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Project Collaboration',
    message: '',
    honeypot: '',
  });

  const [status, setStatus] = useState({
    state: 'idle',
    message: ''
  });

  const headerRef = useScrollReveal({ y: 24, duration: 0.7 });
  const linksRef = useScrollReveal({
    selector: '.contact-link',
    y: 20,
    stagger: 0.08,
    start: 'top 85%'
  });
  const formRef = useScrollReveal({
    y: 24,
    duration: 0.8,
    start: 'top 82%'
  });

  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  const handleCopy = () => {
    navigator.clipboard.writeText(personalProfile.email);
    setCopied(true);

    setTimeout(() => setCopied(false), 2500);
  };

  const validateForm = () => {
    if (formData.honeypot) return false;

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      setStatus({
        state: 'error',
        message: 'Please enter a valid name (at least 2 characters).'
      });
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email.trim())) {
      setStatus({
        state: 'error',
        message: 'Please provide a valid email address.'
      });
      return false;
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setStatus({
        state: 'error',
        message: 'Message must be at least 10 characters long.'
      });
      return false;
    }

    return true;
  };

  // Direct Web3Forms submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (status.state === 'loading') return;

    if (!validateForm()) return;

    if (!web3FormsKey) {
      setStatus({
        state: 'error',
        message: 'Contact form configuration is missing. Please try again later.'
      });
      return;
    }

    setStatus({
      state: 'loading',
      message: 'Sending message...'
    });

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
          subject: '[Portfolio Inquiry] ' + formData.subject,
          message: formData.message.trim(),
          from_name: 'Vismaya Portfolio',
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Message delivery failed.');
      }

      setStatus({
        state: 'success',
        message: 'Message sent successfully! Thank you for contacting me.'
      });

      setFormData({
        name: '',
        email: '',
        subject: 'Project Collaboration',
        message: '',
        honeypot: ''
      });

      setTimeout(() => {
        setStatus({
          state: 'idle',
          message: ''
        });
      }, 7000);

    } catch (error) {
      console.error('Web3Forms Error:', error);

      setStatus({
        state: 'error',
        message: 'Unable to send your message. Please try again later.'
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full flex flex-col justify-between px-6 sm:px-12 md:px-20 lg:px-28 pt-28 pb-10"
    >
      <div className="max-w-6xl w-full mx-auto my-auto py-8">

        {/* Section Header */}
        <div ref={headerRef} className="mb-12 border-b border-aqua/15 pb-6">

          <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full border border-aqua/25 bg-sapphire-deep/55 backdrop-blur-md mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-guppy" />

            <span className="text-[11px] font-mono tracking-widest text-aqua-crystal uppercase">
              09 // CONTACT
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-sans font-light text-softwhite tracking-tight mb-3">
            Let&apos;s <span className="font-semibold text-aqua-crystal">Connect</span>
          </h2>

          <p className="text-sm sm:text-base font-sans text-softwhite-dim font-light max-w-xl">
            Open to discussions on full-stack development, AI engineering, collaborative software projects, and opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left: Direct Channels */}
          <div ref={linksRef} className="lg:col-span-5 space-y-4">

            {/* GitHub */}
            <a
              href={personalProfile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link pond-panel pond-panel-hover p-5 rounded-2xl flex items-center justify-between group"
            >
              <div className="flex items-center space-x-3.5">

                <div className="w-10 h-10 rounded-xl border border-aqua/20 bg-sapphire-abyss/70 flex items-center justify-center text-aqua-crystal">
                  <Github className="w-5 h-5" />
                </div>

                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-guppy-light mb-0.5">
                    GITHUB
                  </div>

                  <div className="text-sm font-medium text-softwhite-pure group-hover:text-aqua-crystal transition-colors">
                    @Vismayas05
                  </div>
                </div>

              </div>

              <span className="text-xs font-mono text-silver-muted group-hover:text-aqua-crystal transition-colors">
                -&gt;
              </span>
            </a>

            {/* LinkedIn */}
            <a
              href={personalProfile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link pond-panel pond-panel-hover p-5 rounded-2xl flex items-center justify-between group"
            >
              <div className="flex items-center space-x-3.5">

                <div className="w-10 h-10 rounded-xl border border-aqua/20 bg-sapphire-abyss/70 flex items-center justify-center text-aqua-crystal">
                  <Linkedin className="w-5 h-5" />
                </div>

                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-guppy-light mb-0.5">
                    LINKEDIN
                  </div>

                  <div className="text-sm font-medium text-softwhite-pure group-hover:text-aqua-crystal transition-colors">
                    Vismaya S
                  </div>
                </div>

              </div>

              <span className="text-xs font-mono text-silver-muted group-hover:text-aqua-crystal transition-colors">
                -&gt;
              </span>
            </a>

            {/* Email */}
            <div className="contact-link pond-panel p-5 rounded-2xl flex items-center justify-between">

              <div className="flex items-center space-x-3.5 min-w-0">

                <div className="w-10 h-10 rounded-xl border border-aqua/20 bg-sapphire-abyss/70 flex items-center justify-center text-aqua-crystal flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>

                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-guppy-light mb-0.5">
                    EMAIL
                  </div>

                  <a
                    href={'mailto:' + personalProfile.email}
                    className="text-sm font-mono text-softwhite-pure hover:text-aqua-crystal transition-colors truncate block"
                  >
                    {personalProfile.email}
                  </a>
                </div>

              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="w-8 h-8 rounded-lg border border-aqua/20 hover:border-guppy/60 bg-sapphire-abyss/70 flex items-center justify-center text-silver hover:text-softwhite-pure transition-all flex-shrink-0 ml-3 active:scale-95"
                aria-label="Copy email to clipboard"
                title="Copy email to clipboard"
              >
                {copied
                  ? <Check className="w-3.5 h-3.5 text-turquoise-glow" />
                  : <Copy className="w-3.5 h-3.5" />
                }
              </button>

            </div>

            {/* Location and Institution */}
            <div className="contact-link pond-panel p-5 rounded-2xl text-xs font-mono space-y-2.5">

              <div className="flex items-center justify-between text-silver-muted">
                <span>LOCATION</span>
                <span className="text-softwhite-pure">KERALA, INDIA</span>
              </div>

              <div className="flex items-center justify-between text-silver-muted">
                <span>INSTITUTION</span>
                <span className="text-silver-light text-right">TRAVANCORE ENG. COLLEGE</span>
              </div>

              <div className="flex items-center justify-between text-silver-muted">
                <span>STATUS</span>
                <span className="text-aqua-crystal">B.TECH CSE (2024–2028) · CGPA 9.17</span>
              </div>

            </div>

            {/* Resume / CV Access */}
            <div className="contact-link pond-panel p-5 rounded-2xl space-y-3 border-l-2 border-l-guppy">

              <div className="text-[10px] font-mono uppercase tracking-wider text-guppy-light">
                CURRICULUM VITAE // PDF
              </div>

              <div className="flex flex-wrap gap-3">

                <a
                  href={personalProfile.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl border border-aqua/30 hover:border-aqua/65 bg-sapphire-abyss/70 hover:bg-sapphire-base text-silver-light hover:text-softwhite-pure text-xs font-mono tracking-wider transition-all active:scale-95"
                >
                  <FileText className="w-3.5 h-3.5 text-aqua-crystal" />
                  <span>View My CV</span>
                </a>

                <a
                  href={personalProfile.cvUrl}
                  download={personalProfile.cvFilename}
                  className="flex-1 inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl border border-guppy/70 bg-guppy/20 hover:bg-guppy/30 text-softwhite-pure text-xs font-mono tracking-wider transition-all active:scale-95"
                >
                  <Download className="w-3.5 h-3.5 text-guppy-light" />
                  <span>Download CV</span>
                </a>

              </div>
            </div>

          </div>

          {/* Right: Contact Form */}
          <div ref={formRef} className="lg:col-span-7 pond-panel p-6 sm:p-8 rounded-2xl">

            <div className="flex items-center justify-between mb-6 pb-3 border-b border-aqua/15">

              <div className="flex items-center space-x-2 text-xs font-mono text-aqua-crystal uppercase tracking-wider">
                <Terminal className="w-4 h-4 flex-shrink-0" />
                <span>SEND A MESSAGE</span>
              </div>

              <span className="text-[10px] font-mono text-silver-muted">
                {web3FormsKey ? 'WEB3FORMS API' : 'CONFIGURATION REQUIRED'}
              </span>

            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">

              {/* Honeypot spam protection */}
              <input
                type="text"
                name="botcheck"
                value={formData.honeypot}
                onChange={(e) =>
                  setFormData({ ...formData, honeypot: e.target.value })
                }
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {/* Name */}
                <div>
                  <label className="block text-xs font-mono text-silver-muted uppercase tracking-wider mb-1.5">
                    Your Name <span className="text-guppy-light">*</span>
                  </label>

                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });

                      if (status.state === 'error') {
                        setStatus({ state: 'idle', message: '' });
                      }
                    }}
                    placeholder="Enter full name"
                    className="w-full px-4 py-3 rounded-xl border border-aqua/20 bg-sapphire-abyss/70 text-sm font-sans text-softwhite-pure placeholder:text-silver-muted/45 focus:outline-none focus:border-aqua focus:ring-1 focus:ring-aqua/30 transition-colors"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-mono text-silver-muted uppercase tracking-wider mb-1.5">
                    Your Email <span className="text-guppy-light">*</span>
                  </label>

                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });

                      if (status.state === 'error') {
                        setStatus({ state: 'idle', message: '' });
                      }
                    }}
                    placeholder="name@domain.com"
                    className="w-full px-4 py-3 rounded-xl border border-aqua/20 bg-sapphire-abyss/70 text-sm font-sans text-softwhite-pure placeholder:text-silver-muted/45 focus:outline-none focus:border-aqua focus:ring-1 focus:ring-aqua/30 transition-colors"
                  />
                </div>

              </div>

              {/* Subject */}
              <div>
                <label className="block text-xs font-mono text-silver-muted uppercase tracking-wider mb-1.5">
                  Subject
                </label>

                <select
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-aqua/20 bg-sapphire-abyss/70 text-sm font-sans text-softwhite-pure focus:outline-none focus:border-aqua focus:ring-1 focus:ring-aqua/30 transition-colors"
                >
                  <option value="Project Collaboration">Project Collaboration</option>
                  <option value="Full Stack Engineering">Full Stack Engineering Opportunity</option>
                  <option value="AI & Machine Learning">AI &amp; Machine Learning</option>
                  <option value="General Inquiry">General Professional Inquiry</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-mono text-silver-muted uppercase tracking-wider mb-1.5">
                  Message <span className="text-guppy-light">*</span>
                </label>

                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });

                    if (status.state === 'error') {
                      setStatus({ state: 'idle', message: '' });
                    }
                  }}
                  placeholder="Share details about your project, team, or opportunity..."
                  className="w-full px-4 py-3 rounded-xl border border-aqua/20 bg-sapphire-abyss/70 text-sm font-sans text-softwhite-pure placeholder:text-silver-muted/45 focus:outline-none focus:border-aqua focus:ring-1 focus:ring-aqua/30 transition-colors resize-none"
                />
              </div>

              {/* Error Message */}
              {status.state === 'error' && (
                <div className="flex items-center space-x-2 text-xs font-mono text-guppy-amber bg-guppy/15 border border-guppy/35 px-3.5 py-2.5 rounded-xl">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}

              {/* Success Message */}
              {status.state === 'success' && (
                <div className="flex items-center space-x-2 text-xs font-mono text-turquoise-glow bg-turquoise/15 border border-turquoise/35 px-3.5 py-2.5 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status.state === 'loading'}
                className="w-full inline-flex items-center justify-center space-x-2.5 px-6 py-3.5 rounded-xl border border-guppy/70 bg-guppy/20 hover:bg-guppy/30 text-softwhite-pure text-xs font-mono tracking-widest uppercase font-medium transition-all duration-300 disabled:opacity-50 active:scale-[0.98]"
              >
                {status.state === 'loading' ? (
                  <span>SENDING...</span>
                ) : (
                  <>
                    <span>SEND MESSAGE</span>
                    <Send className="w-3.5 h-3.5 flex-shrink-0 text-guppy-light" />
                  </>
                )}
              </button>

            </form>
          </div>

        </div>
      </div>

      {/* Footer */}
      <footer className="w-full max-w-6xl mx-auto border-t border-aqua/15 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-silver-muted gap-4">

        <div className="flex items-center space-x-3 flex-wrap gap-y-1">
          <span className="text-softwhite-pure font-medium">Vismaya S</span>
          <span className="text-aqua/40">•</span>
          <span>Full Stack &amp; AI Engineering</span>
          <span className="text-aqua/40">•</span>
          <span>© 2026</span>
        </div>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-aqua/25 hover:border-guppy/60 bg-sapphire-deep/65 hover:bg-sapphire-base text-silver-light hover:text-softwhite-pure transition-all duration-300 active:scale-95"
        >
          <span>RETURN TO SURFACE</span>
          <ArrowUp className="w-3.5 h-3.5 text-guppy-light" />
        </button>

      </footer>
    </section>
  );
}
