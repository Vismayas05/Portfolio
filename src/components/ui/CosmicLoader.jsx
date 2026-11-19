import React, { useState, useEffect } from 'react';

export default function CosmicLoader({ onLoaded }) {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 14) + 6;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setFading(true);
          setTimeout(() => {
            if (onLoaded) onLoaded();
          }, 600);
        }, 400);
      } else {
        setProgress(current);
      }
    }, 60);

    return () => clearInterval(interval);
  }, [onLoaded]);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-espresso-abyss text-ivory transition-opacity duration-700 select-none ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center">
        {/* Orbital Ring Geometry */}
        <div className="relative w-20 h-20 mb-8 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-gold/40 animate-spin-slow" />
          <div className="absolute inset-2 rounded-full border border-bronze/30 border-dashed animate-reverse" />
          <span className="font-serif font-bold text-lg tracking-widest text-gold-light">
            VS
          </span>
        </div>

        {/* Telemetry Indicator */}
        <div className="text-[11px] font-mono tracking-mega text-gold uppercase mb-2">
          VISMAYA ORBIT // SYSTEM 2026
        </div>
        <div className="text-xs font-mono text-ivory-muted/70 tracking-widest">
          CALIBRATING CELESTIAL COORDINATES • {progress}%
        </div>

        {/* Minimal Progress Line */}
        <div className="w-48 h-[1px] bg-gold/20 mt-4 overflow-hidden rounded-full">
          <div
            className="h-full bg-gold transition-all duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
