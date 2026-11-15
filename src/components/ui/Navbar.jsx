import React, { useState, useEffect } from 'react';
import { Compass, Menu, X, Github, Linkedin, Orbit, Sparkles } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';

export default function Navbar({ isExploring, onToggleExplore }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'ABOUT', href: '#about' },
    { label: 'PROJECTS', href: '#projects' },
    { label: 'SKILLS', href: '#skills' },
    { label: 'EXPERIENCE', href: '#experience' },
    { label: 'CONTACT', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 px-6 py-4 md:px-12 transition-all duration-300 ${
          scrolled
            ? 'bg-espresso-abyss/85 backdrop-blur-md border-b border-gold/15 py-3 shadow-xl'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Brand & Monogram */}
          <a href="#" className="flex items-center space-x-3 group">
            <div className="relative flex items-center justify-center w-9 h-9 rounded-full border border-gold/40 bg-espresso-dark/70 backdrop-blur-md shadow-md">
              <span className="font-serif font-bold text-xs tracking-wider text-ivory">VS</span>
              <div className="absolute inset-0 rounded-full border border-gold/20 animate-spin-slow pointer-events-none" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-mega font-mono font-medium text-ivory group-hover:text-gold-light transition-colors">
                VISMAYA ORBIT
              </div>
              <div className="text-[10px] tracking-widest text-gold/80 font-mono">
                SYSTEM // 2026
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8 text-xs font-mono tracking-widest text-ivory-muted">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-gold-light transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-gold hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Icons & Telemetry Mode */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* Social Links */}
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full border border-gold/25 hover:border-gold/60 bg-espresso/50 flex items-center justify-center text-ivory-muted hover:text-gold-light transition-all"
              title="GitHub Profile"
            >
              <Github className="w-3.5 h-3.5" />
            </a>

            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full border border-gold/25 hover:border-gold/60 bg-espresso/50 flex items-center justify-center text-ivory-muted hover:text-gold-light transition-all"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>

            {/* Orbit Telemetry Button */}
            <button
              onClick={onToggleExplore}
              className="text-[10px] font-mono uppercase tracking-widest px-3.5 py-1.5 rounded-full border border-gold/40 bg-espresso-light/40 hover:bg-gold/15 text-ivory hover:text-gold-light transition-all duration-300 backdrop-blur-md"
              title="Toggle Celestial Telemetry Modal"
            >
              {isExploring ? "CLOSE TELEMETRY" : "ORBIT TELEMETRY"}
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={onToggleExplore}
              className="text-[9px] font-mono px-2.5 py-1 rounded-full border border-gold/30 bg-espresso text-gold"
            >
              ORBIT
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-gold/30 bg-espresso/80 text-ivory"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-gold" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-espresso-abyss/95 backdrop-blur-xl md:hidden pt-24 px-8 pb-12 flex flex-col justify-between animate-fadeIn">
          <nav className="flex flex-col space-y-6 text-sm font-mono tracking-widest">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-ivory hover:text-gold-light py-2 border-b border-gold/10"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="space-y-4 pt-6 border-t border-gold/15">
            <div className="text-xs font-mono text-gold uppercase tracking-wider">
              VERIFIED SOCIAL CHANNELS
            </div>
            <div className="flex items-center space-x-4">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-4 py-2 rounded-lg border border-gold/25 bg-espresso text-xs font-mono text-ivory"
              >
                <Github className="w-4 h-4 text-gold" />
                <span>GitHub</span>
              </a>

              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-4 py-2 rounded-lg border border-gold/25 bg-espresso text-xs font-mono text-ivory"
              >
                <Linkedin className="w-4 h-4 text-gold" />
                <span>LinkedIn</span>
              </a>
            </div>

            <div className="text-[11px] font-mono text-ivory-muted/60 pt-2">
              Travancore Engineering College • Kerala, IN
            </div>
          </div>
        </div>
      )}
    </>
  );
}
