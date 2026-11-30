import React, { useState, useEffect, useRef, useCallback } from 'react';
import Loader3DScene from './Loader3DScene';
import { personalProfile } from '../../data/portfolioData';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function CinematicOrbitalLoader({ onLoaded }) {
  const [progress, setProgress] = useState(0);
  const [currentStage, setCurrentStage] = useState(1);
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

    criticalAssets.forEach((url) => {
      const img = new Image();
      img.onload = updateAssetProgress;
      img.onerror = updateAssetProgress;
      img.src = url;
    });

    if (document.fonts) {
      document.fonts.ready.then(updateAssetProgress).catch(updateAssetProgress);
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
    }, 450);
  }, [onLoaded]);

  // 4. Respect prefers-reduced-motion or previously viewed session
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasViewed = sessionStorage.getItem('vismaya_intro_viewed') === 'true';

    if (prefersReduced || hasViewed) {
      const timer = setTimeout(handleSkip, 500);
      return () => clearTimeout(timer);
    }
  }, [handleSkip]);

  // 5. Precise 3.2-Second Cinematic Transition Timeline
  useEffect(() => {
    if (skipped) return;

    const TARGET_DURATION = 3200; // 3.2 seconds total

    const animateSequence = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const linearProgress = Math.min(1, elapsed / TARGET_DURATION);

      setProgress(linearProgress);

      // Phase 1 (0–0.5s): Tunnel immediate display + subtle name
      // Phase 2 (0.5–1.5s): Camera forward traversal + progressive lights
      // Phase 3 (1.5–2.5s): Dimensional frame enters + light sweep
      // Phase 4 (2.5–3.2s): Smooth transition into homepage hero
      if (linearProgress < 0.16) {
        setCurrentStage(1);
      } else if (linearProgress < 0.47) {
        setCurrentStage(2);
      } else if (linearProgress < 0.78) {
        setCurrentStage(3);
      } else {
        setCurrentStage(4);
      }

      if (linearProgress < 1) {
        animFrameRef.current = requestAnimationFrame(animateSequence);
      } else {
        // Smoothly dissolve into Hero
        setFadingOut(true);
        try {
          sessionStorage.setItem('vismaya_intro_viewed', 'true');
        } catch (e) {}
        setTimeout(() => {
          if (onLoaded) onLoaded();
        }, 500);
      }
    };

    animFrameRef.current = requestAnimationFrame(animateSequence);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [onLoaded, skipped]);

  const stageTitles = [
    '',
    '01 // ARCHITECTURAL TUNNEL DETECTED',
    '02 // TRAVERSING 3D PERSPECTIVE',
    '03 // CALIBRATING DIMENSIONAL FRAME',
    '04 // ENTERING HERO DESTINATION',
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Architectural Intro"
      className={`fixed inset-0 z-50 flex flex-col justify-between items-center bg-[#060608] text-softwhite select-none transition-opacity duration-500 ease-out ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Three.js 3D Architectural Tunnel Scene — 100% visible immediately from t = 0.0s */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <Loader3DScene phaseProgress={progress} />
      </div>

      {/* Subtle Studio Vignette */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#060608]/30 to-[#060608] pointer-events-none z-10" />

      {/* Top Header Telemetry (Phase 1: Displays name and identity right away) */}
      <div className="relative z-20 w-full max-w-7xl px-6 sm:px-12 pt-8 flex items-center justify-between text-xs font-mono">
        <div className="flex items-center space-x-3">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          <span className="tracking-widest text-silver-light uppercase font-medium">
            VISMAYA S. // 2026
          </span>
        </div>

        <div className="text-silver-muted hidden sm:inline tracking-wider">
          ASSETS: <span className="text-gold font-semibold">{loadedPercent}%</span>
        </div>
      </div>

      {/* Center Dimensional Identity Card (Appears in Phase 3 & 4) */}
      <div
        className={`relative z-20 flex flex-col items-center text-center transition-all duration-500 max-w-md px-6 ${
          progress >= 0.48 ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4 pointer-events-none'
        }`}
      >
        <div className="text-[11px] font-mono tracking-mega text-gold uppercase mb-2 flex items-center justify-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          <span>INITIALIZING PORTFOLIO</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-[#F5F5F7] uppercase mb-2">
          VISMAYA <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-silver-light to-gold font-normal">S.</span>
        </h2>

        <div className="text-xs font-mono tracking-widest text-silver-light uppercase font-medium">
          FULL STACK DEVELOPER · AI ENGINEERING
        </div>
      </div>

      {/* Bottom Telemetry, Minimal Indicator & Skip Button */}
      <div className="relative z-20 w-full max-w-7xl px-6 sm:px-12 pb-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
        {/* Stage Status */}
        <div className="flex items-center space-x-2.5 text-silver-muted tracking-wider text-[11px]">
          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
          <span>{stageTitles[currentStage]}</span>
        </div>

        {/* Minimal Loading Indicator */}
        <div className="w-56 h-[2px] bg-silver/15 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-silver-light via-gold to-gold-shimmer transition-all duration-100 ease-out"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>

        {/* Skip Option */}
        <button
          onClick={handleSkip}
          className="group flex items-center space-x-2 px-4 py-2 rounded-full border border-silver/20 hover:border-gold/60 bg-graphite-card/70 hover:bg-gold/15 text-silver-light hover:text-softwhite transition-all duration-300 text-[11px] font-mono tracking-wider focus:outline-none focus-visible:ring-1 focus-visible:ring-gold active:scale-95"
        >
          <span>SKIP INTRO</span>
          <ArrowRight className="w-3.5 h-3.5 text-gold group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
}