import React, { useState, useEffect, useRef, useCallback } from 'react';
import Loader3DScene from './Loader3DScene';
import { personalProfile } from '../../data/portfolioData';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function CinematicOrbitalLoader({ onLoaded }) {
  // Phase progress: 0.0 to 1.0 (covers Frames 1 through 5)
  const [progress, setProgress] = useState(0);
  const [currentFrame, setCurrentFrame] = useState(1);
  const [assetsLoaded, setAssetsLoaded] = useState(false);
  const [loadedPercent, setLoadedPercent] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);
  const [skipped, setSkipped] = useState(false);
  const animFrameRef = useRef(null);
  const startTimeRef = useRef(null);

  // 1. Asset Preloader Engine
  useEffect(() => {
    let isMounted = true;
    const criticalAssets = [
      personalProfile.portraitCutout,
      personalProfile.portrait,
      '/projects/stockmate.svg',
      '/projects/ordo.svg',
      '/projects/ako.svg',
      '/projects/weather-dashboard.svg',
    ];

    let loadedCount = 0;
    const totalAssets = criticalAssets.length + 1; // +1 for fonts

    const updateAssetProgress = () => {
      loadedCount++;
      if (isMounted) {
        setLoadedPercent(Math.min(100, Math.round((loadedCount / totalAssets) * 100)));
        if (loadedCount >= totalAssets) {
          setAssetsLoaded(true);
        }
      }
    };

    // Preload image assets
    criticalAssets.forEach((url) => {
      const img = new Image();
      img.onload = updateAssetProgress;
      img.onerror = updateAssetProgress; // Don't hang on broken image
      img.src = url;
    });

    // Preload fonts
    if (document.fonts) {
      document.fonts.ready.then(() => {
        updateAssetProgress();
      }).catch(updateAssetProgress);
    } else {
      updateAssetProgress();
    }

    return () => {
      isMounted = false;
    };
  }, []);

  // 2. Prevent body scrolling while preloader is active
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  // 3. Skip Handler
  const handleSkip = useCallback(() => {
    setSkipped(true);
    setFadingOut(true);
    try {
      sessionStorage.setItem('vismaya_intro_viewed', 'true');
    } catch (e) {}
    setTimeout(() => {
      if (onLoaded) onLoaded();
    }, 550);
  }, [onLoaded]);

  // 4. Respect prefers-reduced-motion or previously viewed session
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasViewed = sessionStorage.getItem('vismaya_intro_viewed') === 'true';

    if (prefersReduced || hasViewed) {
      // Faster immediate entry for reduced-motion or repeat visits in same session
      const timer = setTimeout(() => {
        handleSkip();
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [handleSkip]);

  // 5. Cinematic 5-Frame Sequence Timeline (~4.2 seconds target)
  useEffect(() => {
    if (skipped) return;

    const TARGET_DURATION = 4200; // 4.2s for complete cinematic experience

    const animateSequence = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const linearProgress = Math.min(1, elapsed / TARGET_DURATION);

      setProgress(linearProgress);

      // Frame Stage mapping
      if (linearProgress < 0.22) {
        setCurrentFrame(1); // FRAME 1: DARK INITIALIZATION
      } else if (linearProgress < 0.44) {
        setCurrentFrame(2); // FRAME 2: CAMERA MOVEMENT
      } else if (linearProgress < 0.68) {
        setCurrentFrame(3); // FRAME 3: ORBITAL FORMATION
      } else if (linearProgress < 0.88) {
        setCurrentFrame(4); // FRAME 4: IDENTITY REVEAL
      } else {
        setCurrentFrame(5); // FRAME 5: TRANSITION INTO PORTFOLIO
      }

      if (linearProgress < 1) {
        animFrameRef.current = requestAnimationFrame(animateSequence);
      } else {
        // Complete & Transition
        setFadingOut(true);
        try {
          sessionStorage.setItem('vismaya_intro_viewed', 'true');
        } catch (e) {}
        setTimeout(() => {
          if (onLoaded) onLoaded();
        }, 650);
      }
    };

    animFrameRef.current = requestAnimationFrame(animateSequence);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [onLoaded, skipped]);

  // Helper telemetry titles
  const frameLabels = [
    '',
    'FRAME 01 // DARK INITIALIZATION — ARCHITECTURAL VOID',
    'FRAME 02 // FORWARD TRAVERSAL — PERSPECTIVE CALIBRATION',
    'FRAME 03 // ORBITAL MATRIX — MULTI-AXIS FORMATION',
    'FRAME 04 // IDENTITY VERIFICATION — VISMAYA S.',
    'FRAME 05 // SYSTEM READY — ENTERING PORTFOLIO',
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio Cinematic Intro"
      className={`fixed inset-0 z-50 flex flex-col justify-between items-center bg-[#050506] text-softwhite select-none transition-all duration-700 ease-in-out ${
        fadingOut ? 'opacity-0 pointer-events-none scale-105' : 'opacity-100'
      }`}
    >
      {/* 3D Cinematic Scene Layer */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <Loader3DScene phaseProgress={progress} />
      </div>

      {/* Subtle Ambient Vignette */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#050506]/40 to-[#050506] pointer-events-none z-10" />

      {/* Top Header Telemetry */}
      <div className="relative z-20 w-full max-w-7xl px-6 sm:px-12 pt-8 flex items-center justify-between text-xs font-mono">
        <div className="flex items-center space-x-3">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          <span className="tracking-widest text-silver-light uppercase">
            VISMAYA ORBIT // 3D ARCHITECTURAL INTRO
          </span>
        </div>

        <div className="text-silver-muted hidden sm:inline tracking-wider">
          ASSETS SYNCHRONIZED: <span className="text-gold font-semibold">{loadedPercent}%</span>
        </div>
      </div>

      {/* Central Identity Reveal (Frame 4 & 5) */}
      <div
        className={`relative z-20 flex flex-col items-center text-center transition-all duration-700 max-w-xl px-4 ${
          progress > 0.65 ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-6 pointer-events-none'
        }`}
      >
        {/* Central Circular Portrait in Orbital Core */}
        <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full p-1 border border-gold/60 shadow-[0_0_35px_rgba(196,164,119,0.35)] mb-6 flex items-center justify-center bg-graphite-card/90 backdrop-blur-md overflow-hidden">
          {/* Subtle Rotating Ring highlight */}
          <div className="absolute inset-0 rounded-full border border-silver/30 animate-spin" style={{ animationDuration: '14s' }} />
          <img
            src={personalProfile.portraitCutout}
            alt="Vismaya S."
            className="w-full h-full object-cover object-top scale-110"
          />
        </div>

        {/* Elegant Name Reveal */}
        <div className="text-xs font-mono tracking-mega text-gold uppercase mb-1.5 flex items-center justify-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          <span>COMPUTER SCIENCE &amp; ENGINEERING</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-sans font-extrabold tracking-tight text-softwhite uppercase mb-2">
          VISMAYA <span className="text-silver-gold font-normal">S.</span>
        </h1>

        {/* Subtitle */}
        <div className="text-xs sm:text-sm font-mono tracking-widest text-silver-light uppercase font-medium">
          FULL STACK DEVELOPER <span className="text-gold">·</span> AI ENGINEERING
        </div>
      </div>

      {/* Bottom Telemetry, Progress Line & Skip Action */}
      <div className="relative z-20 w-full max-w-7xl px-6 sm:px-12 pb-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
        {/* Active Frame Indicator */}
        <div className="flex items-center space-x-3 text-silver-muted tracking-wider text-[11px]">
          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
          <span>{frameLabels[currentFrame]}</span>
        </div>

        {/* Minimal Progress Bar */}
        <div className="w-64 h-[2px] bg-silver/15 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-silver-light via-gold to-gold-shimmer transition-all duration-100 ease-out"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>

        {/* Skip Option */}
        <button
          onClick={handleSkip}
          className="group flex items-center space-x-2 px-4 py-2 rounded-full border border-silver/20 hover:border-gold/50 bg-graphite-card/60 hover:bg-gold/15 text-silver-light hover:text-softwhite transition-all duration-300 text-[11px] font-mono tracking-wider focus:outline-none focus-visible:ring-1 focus-visible:ring-gold active:scale-95"
        >
          <span>SKIP INTRO</span>
          <ArrowRight className="w-3.5 h-3.5 text-gold group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
}