import React, { useEffect, useState, useRef, useCallback } from 'react';
import { ArrowRight } from 'lucide-react';

export default function CinematicIntroOverlay({ onIntroComplete, onProgressUpdate }) {
  const [progress, setProgress] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);
  const [sceneStage, setSceneStage] = useState('SCENE A');
  const animFrameRef = useRef(null);
  const startTimeRef = useRef(null);

  const handleSkip = useCallback(() => {
    setFadingOut(true);
    try {
      sessionStorage.setItem('vismaya_intro_viewed', 'true');
    } catch (e) {}
    setTimeout(() => {
      if (onIntroComplete) onIntroComplete();
    }, 450);
  }, [onIntroComplete]);

  // Check prefers-reduced-motion or previously viewed session
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasViewed = sessionStorage.getItem('vismaya_intro_viewed') === 'true';

    if (prefersReduced || hasViewed) {
      const timer = setTimeout(handleSkip, 350);
      return () => clearTimeout(timer);
    }
  }, [handleSkip]);

  // Lock body scroll while intro is playing
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  // Fast, punchy 2.6-second cinematic sequence
  useEffect(() => {
    const INTRO_DURATION = 2600; // 2.6s

    const runTimeline = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const linear = Math.min(1, elapsed / INTRO_DURATION);

      setProgress(linear);
      if (onProgressUpdate) onProgressUpdate(linear);

      if (linear < 0.3) {
        setSceneStage('01 // INITIALIZING ARCHITECTURAL ENVIRONMENT');
      } else if (linear < 0.65) {
        setSceneStage('02 // TRAVERSING 3D PERSPECTIVE');
      } else if (linear < 0.88) {
        setSceneStage('03 // LIGHTING CALIBRATION');
      } else {
        setSceneStage('04 // TRANSITIONING TO PORTFOLIO');
      }

      if (linear < 1) {
        animFrameRef.current = requestAnimationFrame(runTimeline);
      } else {
        setFadingOut(true);
        try {
          sessionStorage.setItem('vismaya_intro_viewed', 'true');
        } catch (e) {}
        setTimeout(() => {
          if (onIntroComplete) onIntroComplete();
        }, 450);
      }
    };

    animFrameRef.current = requestAnimationFrame(runTimeline);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [onIntroComplete, onProgressUpdate]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Architectural Opening"
      className={`fixed inset-0 z-50 flex flex-col justify-between items-center pointer-events-none select-none transition-opacity duration-500 ease-out ${
        fadingOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Top Header Telemetry — Neutral system telemetry, NO duplicate name */}
      <div className="w-full max-w-7xl px-6 sm:px-12 pt-8 flex items-center justify-between text-xs font-mono">
        <div className="flex items-center space-x-3 pointer-events-auto">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          <span className="tracking-widest text-silver-light uppercase font-medium">
            ARCHITECTURAL SYSTEM // 2026
          </span>
        </div>

        <div className="text-silver-muted hidden sm:inline tracking-wider">
          {sceneStage}
        </div>
      </div>

      {/* Center is completely clear: NO giant duplicate name here, letting the 3D scene shine */}
      <div className="my-auto" />

      {/* Bottom Bar: Status line & Minimal Loading Bar & Skip Button */}
      <div className="w-full max-w-7xl px-6 sm:px-12 pb-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
        {/* Stage Status */}
        <div className="flex items-center space-x-2.5 text-silver-muted tracking-wider text-[11px]">
          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
          <span>{sceneStage}</span>
        </div>

        {/* Minimal Progress Bar */}
        <div className="w-56 h-[1.5px] bg-silver/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-silver-light via-gold to-gold-shimmer transition-all duration-100 ease-out"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>

        {/* Skip Option */}
        <button
          onClick={handleSkip}
          className="pointer-events-auto group flex items-center space-x-2 px-4 py-2 rounded-full border border-silver/20 hover:border-gold/60 bg-graphite-card/80 hover:bg-gold/15 text-silver-light hover:text-softwhite transition-all duration-300 text-[11px] font-mono tracking-wider focus:outline-none focus-visible:ring-1 focus-visible:ring-gold active:scale-95"
        >
          <span>SKIP INTRO</span>
          <ArrowRight className="w-3.5 h-3.5 text-gold group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
}