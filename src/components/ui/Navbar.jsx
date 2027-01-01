import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Volume2, VolumeX } from 'lucide-react';
import { personalProfile } from '../../data/portfolioData';

const NAV_LINKS = [
  { label: 'Home', href: '#hero', id: 'hero' },
  { label: 'About Me', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({ musicPlaying = false, onToggleMusic }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActive] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      for (const { id } of NAV_LINKS) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          if (scrollPos >= top && scrollPos < top + rect.height) {
            setActive(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 px-6 sm:px-12 transition-all duration-300 ${
          scrolled
            ? 'bg-pond-abyss/80 backdrop-blur-md border-b border-sage/15 py-3 shadow-2xl shadow-pond-abyss/70'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Editorial Identity */}
          <a href="#hero" className="flex items-center space-x-3 group" aria-label="Vismaya S Portfolio">
            <div className="flex items-center justify-center w-9 h-9 rounded-full border border-gold/30 bg-pond-deep/75 group-hover:border-gold/75 transition-colors duration-300">
              <span className="font-serif italic font-semibold text-sm text-softwhite">VS</span>
            </div>
            <span className="text-xs uppercase tracking-widest font-sans font-medium text-softwhite group-hover:text-gold-light transition-colors duration-300">
              Vismaya S
            </span>
          </a>

          {/* Desktop Navigation — 6 core sections */}
          <nav
            className="hidden lg:flex items-center space-x-7 text-[11px] font-mono uppercase tracking-widest"
            aria-label="Site navigation"
          >
            {NAV_LINKS.map(({ label, href, id }) => {
              const isActive = activeSection === id;
              return (
                <a
                  key={id}
                  href={href}
                  className={`relative py-1 transition-colors duration-200 ${
                    isActive ? 'text-gold-light font-medium' : 'text-sage-muted hover:text-softwhite'
                  }`}
                >
                  {label}
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-gold transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Audio Toggle, Socials & Mobile Menu */}
          <div className="flex items-center space-x-2.5 sm:space-x-3">
            {onToggleMusic && (
              <button
                type="button"
                onClick={onToggleMusic}
                aria-label={musicPlaying ? 'Mute ambient pond audio' : 'Play ambient pond audio'}
                title={musicPlaying ? 'Mute ambient pond audio' : 'Play ambient pond audio'}
                className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-200 ${
                  musicPlaying
                    ? 'border-gold/65 bg-gold/15 text-gold-light hover:bg-gold/25'
                    : 'border-sage/20 bg-pond-deep/65 text-sage hover:border-gold/50 hover:text-softwhite'
                }`}
              >
                {musicPlaying ? (
                  <Volume2 className="w-3.5 h-3.5" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5" />
                )}
              </button>
            )}

            <div className="hidden sm:flex items-center space-x-2.5">
              <a
                href={personalProfile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-8 h-8 rounded-full border border-sage/20 hover:border-gold/55 bg-pond-deep/65 flex items-center justify-center text-sage hover:text-softwhite transition-all duration-200"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
              <a
                href={personalProfile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-8 h-8 rounded-full border border-sage/20 hover:border-gold/55 bg-pond-deep/65 flex items-center justify-center text-sage hover:text-softwhite transition-all duration-200"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="lg:hidden p-2 rounded-full border border-sage/20 bg-pond-deep/80 text-sage-light hover:text-softwhite hover:border-gold/45 transition-all"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed inset-0 z-30 bg-pond-abyss/95 backdrop-blur-xl lg:hidden flex flex-col justify-center transition-opacity duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
      >
        <nav className="flex flex-col items-center space-y-6 text-base font-mono uppercase tracking-widest text-center px-8 pt-20">
          {NAV_LINKS.map(({ label, href, id }) => (
            <a
              key={id}
              href={href}
              onClick={() => setMenuOpen(false)}
              className={`py-1.5 transition-colors duration-200 ${
                activeSection === id ? 'text-gold-light font-medium' : 'text-sage-muted hover:text-softwhite'
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex justify-center space-x-6 mt-12 pt-6 border-t border-sage/15 mx-8">
          <a
            href={personalProfile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-xs font-mono text-sage-muted hover:text-gold-light transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            <Github className="w-4 h-4" />
            <span>GITHUB</span>
          </a>
          <a
            href={personalProfile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-xs font-mono text-sage-muted hover:text-gold-light transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            <Linkedin className="w-4 h-4" />
            <span>LINKEDIN</span>
          </a>
        </div>
      </div>
    </>
  );
}
