import React, { useState, useEffect } from 'react';

export default function TunnelLoader({ onLoaded }) {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 16) + 10;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setFading(true);
          setTimeout(() => {
            if (onLoaded) onLoaded();
          }, 500);
        }, 300);
      } else {
        setProgress(current);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [onLoaded]);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-graphite-void text-softwhite transition-opacity duration-500 select-none ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center">
        {/* Minimal Geometric Monogram */}
        <div className="relative w-16 h-16 mb-8 flex items-center justify-center">
          <div className="absolute inset-0 rounded-2xl border border-silver/20 bg-graphite-deep/80" />
          <div className="absolute inset-1 rounded-xl border border-gold/40" />
          <span className="font-mono font-bold text-sm tracking-wider text-softwhite">
            VS
          </span>
        </div>

        {/* Telemetry Indicator */}
        <div className="text-[10px] font-mono tracking-mega text-gold uppercase mb-2">
          VISMAYA S // SYSTEM 2026
        </div>
        <div className="text-xs font-mono text-silver-muted tracking-widest">
          INITIALIZING ARCHITECTURAL TUNNEL • {progress}%
        </div>

        {/* Minimal Progress Line */}
        <div className="w-48 h-[1.5px] bg-graphite-border mt-4 overflow-hidden rounded-full">
          <div
            className="h-full bg-gold transition-all duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
