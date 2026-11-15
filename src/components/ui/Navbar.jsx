import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Sparkles } from 'lucide-react';
import { personalProfile } from '../../data/portfolioData';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sectionIds = ['home', 'about', 'projects', 'beyond', 'contact'];
      const scrollPos = window.scrollY + window.innerHeight * 0.35;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'HOME', href: '#home', id: 'home' },
    { label: 'ABOUT', href: '#about', id: 'about' },
    { label: 'PROJECTS', href: '#projects', id: 'projects' },
    { label: 'BEYOND CODE', href: '#beyond', id: 'beyond' },
    { label: 'CONTACT', href: '#contact', id: 'contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 px-6 sm:px-12 transition-all duration-300 ${
          scrolled
            ? 'bg-espresso-abyss/85 backdrop-blur-md border-b border-gold/15 py-3 shadow-xl'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Minimalist Monogram */}
          <a href="#home" className="flex items-center space-x-3 group">
            <div className="relative flex items-center justify-center w-9 h-9 rounded-full border border-gold/40 bg-espresso-dark/70 backdrop-blur-md">
              <span className="font-serif font-bold text-xs tracking-wider text-ivory">VS</span>
            </div>
            <div>
              <div className="text-xs uppercase tracking-mega font-mono font-medium text-ivory group-hover:text-gold-light transition-colors">
                VISMAYA ORBIT
              </div>
            </div>
          </a>

          {/* Desktop 5-Section Nav */}
          <nav className="hidden md:flex items-center space-x-8 text-xs font-mono tracking-widest">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`transition-colors relative py-1 ${
                    isActive ? 'text-gold-light font-medium' : 'text-ivory-muted hover:text-gold-light'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-gold transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Social Channels */}
          <div className="hidden sm:flex items-center space-x-3">
            <a
              href={personalProfile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full border border-gold/25 hover:border-gold/60 bg-espresso/50 flex items-center justify-center text-ivory-muted hover:text-gold-light transition-all"
              title="GitHub Profile"
              aria-label="GitHub Profile"
            >
              <Github className="w-3.5 h-3.5" />
            </a>

            <a
              href={personalProfile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full border border-gold/25 hover:border-gold/60 bg-espresso/50 flex items-center justify-center text-ivory-muted hover:text-gold-light transition-all"
              title="LinkedIn Profile"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg border border-gold/30 bg-espresso/80 text-ivory"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-gold" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-espresso-abyss/95 backdrop-blur-xl md:hidden pt-24 px-8 pb-12 flex flex-col justify-between animate-fadeIn">
          <nav className="flex flex-col space-y-5 text-sm font-mono tracking-widest">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-ivory hover:text-gold-light py-2 border-b border-gold/10 flex items-center justify-between"
              >
                <span>{link.label}</span>
                {activeSection === link.id && (
                  <span className="text-[10px] text-gold font-mono">[CURRENT]</span>
                )}
              </a>
            ))}
          </nav>

          <div className="space-y-4 pt-6 border-t border-gold/15">
            <div className="flex items-center space-x-4">
              <a
                href={personalProfile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-4 py-2 rounded-lg border border-gold/25 bg-espresso text-xs font-mono text-ivory"
              >
                <Github className="w-4 h-4 text-gold" />
                <span>GitHub</span>
              </a>

              <a
                href={personalProfile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-4 py-2 rounded-lg border border-gold/25 bg-espresso text-xs font-mono text-ivory"
              >
                <Linkedin className="w-4 h-4 text-gold" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
