import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Volume2, VolumeX } from 'lucide-react';
import { personalProfile } from '../../data/portfolioData';

const NAV_LINKS = [
  { label: 'HOME', href: '#hero', id: 'hero' },
  { label: 'ABOUT', href: '#about', id: 'about' },
  { label: 'SKILLS', href: '#skills', id: 'skills' },
  { label: 'PROJECTS', href: '#projects', id: 'projects' },
  { label: 'EXPERIENCE', href: '#experience', id: 'experience' },
  { label: 'CONTACT', href: '#contact', id: 'contact' },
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
        if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          setActive(id);
          break;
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
            ? 'bg-sapphire-abyss/80 backdrop-blur-md border-b border-aqua/15 py-3 shadow-2xl shadow-sapphire-abyss/60'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Brand Monogram — Consistent Manrope Typography */}
          <a href="#hero" className="flex items-center space-x-3 group" aria-label="Return to top">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl border border-aqua/25 bg-sapphire-deep/75 group-hover:border-guppy/70 transition-colors duration-300">
              <span className="font-sans font-bold text-xs tracking-wider text-softwhite">VS</span>
            </div>
            <span className="text-xs uppercase tracking-widest font-sans font-semibold text-softwhite group-hover:text-aqua-crystal transition-colors duration-300">
              Vismaya S
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center space-x-7 text-[11px] font-mono tracking-widest"
            aria-label="Site navigation"
          >
            {NAV_LINKS.map(({ label, href, id }) => {
              const isActive = activeSection === id;
              return (
                <a
                  key={id}
                  href={href}
                  className={`relative py-1 transition-colors duration-200 ${
                    isActive ? 'text-aqua-crystal font-medium' : 'text-silver-muted hover:text-softwhite'
                  }`}
                >
                  {label}
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-guppy transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Audio Toggle, Socials & Mobile Toggle */}
          <div className="flex items-center space-x-2.5 sm:space-x-3">
            {onToggleMusic && (
              <button
                type="button"
                onClick={onToggleMusic}
                aria-label={musicPlaying ? 'Mute ambient pond music' : 'Play ambient pond music'}
                title={musicPlaying ? 'Mute ambient music' : 'Play ambient music'}
                className={`inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg border text-[10px] font-mono tracking-wider uppercase transition-all duration-200 ${
                  musicPlaying
                    ? 'border-guppy/60 bg-guppy/15 text-softwhite-pure'
                    : 'border-aqua/25 bg-sapphire-deep/65 text-silver hover:border-aqua/60 hover:text-softwhite'
                }`}
              >
                {musicPlaying ? (
                  <Volume2 className="w-3.5 h-3.5 text-guppy-light" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5 text-aqua" />
                )}
                <span className="hidden sm:inline">{musicPlaying ? 'MUSIC ON' : 'SOUND'}</span>
              </button>
            )}

            <div className="hidden sm:flex items-center space-x-2.5">
              <a
                href={personalProfile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-8 h-8 rounded-lg border border-aqua/20 hover:border-aqua/60 bg-sapphire-deep/65 flex items-center justify-center text-silver hover:text-softwhite transition-all duration-200"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
              <a
                href={personalProfile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-8 h-8 rounded-lg border border-aqua/20 hover:border-aqua/60 bg-sapphire-deep/65 flex items-center justify-center text-silver hover:text-softwhite transition-all duration-200"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="lg:hidden p-2 rounded-lg border border-aqua/20 bg-sapphire-deep/80 text-silver-light hover:text-softwhite hover:border-aqua/45 transition-all"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed inset-0 z-30 bg-sapphire-abyss/95 backdrop-blur-xl lg:hidden flex flex-col justify-center transition-opacity duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
      >
        <nav className="flex flex-col items-center space-y-6 text-base font-mono tracking-widest text-center px-8 pt-20">
          {NAV_LINKS.map(({ label, href, id }) => (
            <a
              key={id}
              href={href}
              onClick={() => setMenuOpen(false)}
              className={`py-1.5 transition-colors duration-200 ${
                activeSection === id ? 'text-aqua-crystal font-medium' : 'text-silver-muted hover:text-softwhite'
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex justify-center space-x-6 mt-12 pt-6 border-t border-aqua/15 mx-8">
          <a
            href={personalProfile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-xs font-mono text-silver-muted hover:text-aqua-crystal transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            <Github className="w-4 h-4" />
            <span>GITHUB</span>
          </a>
          <a
            href={personalProfile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-xs font-mono text-silver-muted hover:text-aqua-crystal transition-colors"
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
