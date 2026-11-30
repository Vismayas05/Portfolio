import React, { useEffect, useState, useRef, useCallback } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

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
      const timer = setTimeout(handleSkip, 400);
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

  // 3.4-second cinematic sequence
  useEffect(() => {
    const INTRO_DURATION = 3400; // 3.4s

    const runTimeline = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const linear = Math.min(1, elapsed / INTRO_DURATION);

      setProgress(linear);
      if (onProgressUpdate) onProgressUpdate(linear);

      if (linear < 0.28) {
        setSceneStage('SCENE A // IMMEDIATE VISUAL INTRO');
      } else if (linear < 0.65) {
        setSceneStage('SCENE B // SCULPTURAL REVEAL');
      } else if (linear < 0.88) {
        setSceneStage('SCENE C // CAMERA TRANSITION');
      } else {
        setSceneStage('SCENE D // HERO SETTLEMENT');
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
        }, 500);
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
      aria-label="Architectural Cinematic Opening"
      className={`fixed inset-0 z-50 flex flex-col justify-between items-center pointer-events-none select-none transition-opacity duration-600 ease-out ${
        fadingOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Top Header Telemetry — Visible immediately from t = 0.0s */}
      <div className="w-full max-w-7xl px-6 sm:px-12 pt-8 flex items-center justify-between text-xs font-mono">
        <div className="flex items-center space-x-3 pointer-events-auto">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          <span className="tracking-widest text-silver-light uppercase font-medium">
            VISMAYA S. // ARCHITECTURAL INTRO
          </span>
        </div>

        <div className="text-silver-muted hidden sm:inline tracking-wider">
          {sceneStage}
        </div>
      </div>

      {/* Mid-Screen Subtle Typographic Reveal in Scene B (Progress 0.35 to 0.8) */}
      <div
        className={`flex flex-col items-center text-center transition-all duration-700 max-w-lg px-6 ${
          progress >= 0.32 && progress <= 0.85
            ? 'opacity-100 scale-100 translate-y-0'
            : 'opacity-0 scale-95 translate-y-4'
        }`}
      >
        <div className="text-[11px] font-mono tracking-mega text-gold uppercase mb-2 flex items-center justify-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          <span>VISMAYA ORBIT</span>
        </div>

        <h2 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight text-[#F5F5F7] mb-2">
          Vismaya <span className="font-sans font-light text-silver-gold">S.</span>
        </h2>

        <div className="text-xs sm:text-sm font-mono tracking-widest text-silver-light uppercase font-medium">
          FULL STACK DEVELOPER · AI ENGINEERING
        </div>
      </div>

      {/* Bottom Bar: Status line & Skip Button */}
      <div className="w-full max-w-7xl px-6 sm:px-12 pb-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
        {/* Stage Status */}
        <div className="flex items-center space-x-2.5 text-silver-muted tracking-wider text-[11px]">
          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
          <span>{sceneStage}</span>
        </div>

        {/* Minimal Progress Bar */}
        <div className="w-56 h-[1.5px] bg-silver/15 rounded-full overflow-hidden">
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