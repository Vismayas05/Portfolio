import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Terminal } from 'lucide-react';
import { personalProfile } from '../../data/portfolioData';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { label: 'HOME', href: '#hero', id: 'hero' },
    { label: 'ABOUT', href: '#about', id: 'about' },
    { label: 'SKILLS', href: '#skills', id: 'skills' },
    { label: 'PROJECTS', href: '#projects', id: 'projects' },
    { label: 'EXPERIENCE', href: '#experience', id: 'experience' },
    { label: 'CONTACT', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sectionIds = ['hero', 'about', 'skills', 'projects', 'experience', 'contact'];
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

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 px-6 sm:px-12 transition-all duration-300 ${
          scrolled
            ? 'bg-graphite-void/85 backdrop-blur-md border-b border-silver/10 py-3 shadow-2xl'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Minimalist Monogram / Brand */}
          <a href="#hero" className="flex items-center space-x-3 group">
            <div className="relative flex items-center justify-center w-9 h-9 rounded-xl border border-silver/20 bg-graphite-deep/80 backdrop-blur-md group-hover:border-gold/60 transition-colors">
              <span className="font-mono font-bold text-xs tracking-wider text-softwhite">VS</span>
            </div>
            <div>
              <div className="text-xs uppercase tracking-mega font-mono font-medium text-softwhite group-hover:text-gold transition-colors">
                VIS MAYA
              </div>
            </div>
          </a>

          {/* Desktop 6-Destination Navigation */}
          <nav className="hidden lg:flex items-center space-x-7 text-xs font-mono tracking-widest">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`transition-colors relative py-1 ${
                    isActive ? 'text-gold font-medium' : 'text-silver-muted hover:text-softwhite'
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
              className="w-8 h-8 rounded-lg border border-silver/20 hover:border-gold/60 bg-graphite-card/60 flex items-center justify-center text-silver-muted hover:text-softwhite transition-all"
              title="GitHub Profile"
              aria-label="GitHub Profile"
            >
              <Github className="w-3.5 h-3.5" />
            </a>

            <a
              href={personalProfile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg border border-silver/20 hover:border-gold/60 bg-graphite-card/60 flex items-center justify-center text-silver-muted hover:text-softwhite transition-all"
              title="LinkedIn Profile"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg border border-silver/20 bg-graphite-deep text-silver-light hover:text-softwhite focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-graphite-void/95 backdrop-blur-xl lg:hidden flex flex-col justify-center px-8 pt-20 pb-10">
          <nav className="flex flex-col space-y-5 text-base font-mono tracking-widest text-center">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 transition-colors ${
                  activeSection === link.id ? 'text-gold font-medium' : 'text-silver-muted hover:text-softwhite'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex justify-center space-x-6 mt-10 pt-6 border-t border-silver/10">
            <a
              href={personalProfile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-xs font-mono text-silver-muted hover:text-gold"
            >
              <Github className="w-4 h-4" />
              <span>GITHUB</span>
            </a>
            <a
              href={personalProfile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-xs font-mono text-silver-muted hover:text-gold"
            >
              <Linkedin className="w-4 h-4" />
              <span>LINKEDIN</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
