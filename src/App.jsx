import React, { useState, useEffect, useRef, useCallback, memo, lazy, Suspense } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PondCanvas from './components/canvas/PondCanvas';
import Navbar from './components/ui/Navbar';
import PondLoader from './components/ui/PondLoader';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import { pondAudio } from './utils/pondAudioEngine';

const SkillsSection = lazy(() => import('./components/sections/SkillsSection'));
const ProjectsSection = lazy(() => import('./components/sections/ProjectsSection'));
const ExperienceSection = lazy(() => import('./components/sections/ExperienceSection'));
const ContactSection = lazy(() => import('./components/sections/ContactSection'));

gsap.registerPlugin(ScrollTrigger);

const MemoNavbar = memo(Navbar);
const MemoHeroSection = memo(HeroSection);
const MemoAboutSection = memo(AboutSection);

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [modelError, setModelError] = useState(false);
  const mainRef = useRef(null);

  // Shared mutable scroll state read at 60fps inside Three.js useFrame
  const scrollRef = useRef({ progress: 0, velocity: 0 });

  useEffect(() => {
    const mainEl = mainRef.current;
    if (!mainEl) return;

    let decayRaf = null;
    const st = ScrollTrigger.create({
      trigger: mainEl,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        scrollRef.current.progress = self.progress;
        scrollRef.current.velocity = Math.min(Math.abs(self.getVelocity()) / 2400, 1.5);
        pondAudio.setDepth(self.progress);
      },
    });

    const decayVelocity = () => {
      scrollRef.current.velocity *= 0.92;
      decayRaf = requestAnimationFrame(decayVelocity);
    };
    decayRaf = requestAnimationFrame(decayVelocity);

    const handleFirstGesture = async (e) => {
      if (e.target?.closest?.('button[aria-label*="music"], button[aria-label*="audio"]')) return;
      const started = await pondAudio.start(true);
      if (started) {
        setMusicPlaying(true);
        pondAudio.setDepth(scrollRef.current.progress);
      }
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });

    return () => {
      st.kill();
      if (decayRaf) cancelAnimationFrame(decayRaf);
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
      pondAudio.stop(false);
    };
  }, []);

  const handleToggleMusic = useCallback(async () => {
    const nowPlaying = await pondAudio.toggle();
    setMusicPlaying(nowPlaying);
    if (nowPlaying) {
      pondAudio.setDepth(scrollRef.current.progress);
      pondAudio.playRippleChime();
    }
  }, []);

  const handleExplore = useCallback(async () => {
    const aboutEl = document.getElementById('about');
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: 'smooth' });
    }
    const started = await pondAudio.start(true);
    if (started) {
      setMusicPlaying(true);
      pondAudio.playRippleChime();
    }
  }, []);

  const handleLoaded = useCallback(() => {
    setLoaded(true);
    setTimeout(() => ScrollTrigger.refresh(), 250);
  }, []);

  const handleModelError = useCallback(() => {
    setModelError(true);
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-pond-abyss text-softwhite selection:bg-gold/30 selection:text-softwhite-pure overflow-x-hidden">
      {!loaded && <PondLoader onLoaded={handleLoaded} />}

      {/* 1. Continuous 3D Living Emerald Koi Pond */}
      <PondCanvas scrollRef={scrollRef} onModelError={handleModelError} />

      {/* 2. Subtle Emerald Perimeter Vignette */}
      <div className="fixed inset-0 pointer-events-none z-0 pond-vignette" aria-hidden="true" />

      {/* Non-intrusive notice only if 3D koi model failed to load */}
      {modelError && (
        <div
          role="status"
          className="fixed bottom-4 right-4 z-40 px-4 py-2 rounded-xl border border-gold/35 bg-pond-abyss/85 backdrop-blur-md text-[11px] font-mono text-sage-light"
        >
          3D Koi model unavailable — showing pond environment.
        </div>
      )}

      {/* 3. Minimal Fixed Navigation */}
      <MemoNavbar musicPlaying={musicPlaying} onToggleMusic={handleToggleMusic} />

      {/* 4. 6 Core Portfolio Sections over the Living Pond */}
      <main ref={mainRef} className="relative z-10 w-full">
        <MemoHeroSection
          onExplore={handleExplore}
          musicPlaying={musicPlaying}
          onToggleMusic={handleToggleMusic}
        />
        <MemoAboutSection />

        <Suspense fallback={<div className="min-h-screen" />}>
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <ContactSection />
        </Suspense>
      </main>
    </div>
  );
}
