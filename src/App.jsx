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
const CredentialsSection = lazy(() => import('./components/sections/CredentialsSection'));
const ContactSection = lazy(() => import('./components/sections/ContactSection'));

gsap.registerPlugin(ScrollTrigger);

const MemoNavbar = memo(Navbar);
const MemoHeroSection = memo(HeroSection);
const MemoAboutSection = memo(AboutSection);

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const mainRef = useRef(null);

  // Shared mutable scroll state read at 60fps inside Three.js useFrame (0 React re-renders on scroll)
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

    // Smoothly decay velocity back to calm glide when scrolling stops
    const decayVelocity = () => {
      scrollRef.current.velocity *= 0.92;
      decayRaf = requestAnimationFrame(decayVelocity);
    };
    decayRaf = requestAnimationFrame(decayVelocity);

    // Auto-start serene music smoothly upon first user gesture anywhere (unless muted)
    const handleFirstGesture = async (e) => {
      // If user clicked directly on the sound toggle button, let handleToggleMusic manage it
      if (e.target?.closest?.('button[aria-label*="music"]')) return;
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
    // Start serene ambient score on user's Explore click (unless explicitly muted)
    const started = await pondAudio.start(true);
    if (started) {
      setMusicPlaying(true);
      pondAudio.playRippleChime();
    }
  }, []);

  const handleLoaded = useCallback(() => {
    setLoaded(true);
    // Refresh ScrollTrigger measurements once lazy sections mount
    setTimeout(() => ScrollTrigger.refresh(), 250);
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-sapphire-abyss text-softwhite selection:bg-aqua/30 selection:text-softwhite-pure overflow-x-hidden">
      {!loaded && <PondLoader onLoaded={handleLoaded} />}

      {/* 1. Continuous 3D Crystal-Clear Blue Pond & Orange Guppy */}
      <PondCanvas scrollRef={scrollRef} />

      {/* 2. Subtle Aquatic Perimeter Vignette */}
      <div className="fixed inset-0 pointer-events-none z-0 pond-vignette" aria-hidden="true" />

      {/* 3. Minimal Fixed Navigation */}
      <MemoNavbar musicPlaying={musicPlaying} onToggleMusic={handleToggleMusic} />

      {/* 4. Continuous Underwater Journey Sections */}
      <main ref={mainRef} className="relative z-10 w-full">
        <MemoHeroSection onExplore={handleExplore} />
        <MemoAboutSection />

        <Suspense fallback={<div className="min-h-screen" />}>
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <CredentialsSection />
          <ContactSection />
        </Suspense>
      </main>
    </div>
  );
}
