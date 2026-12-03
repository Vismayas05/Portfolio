import React, { useEffect, useState } from 'react';
import { useGLTF } from '@react-three/drei';

export default function PondLoader({ onLoaded }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    let active = true;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Preload fonts and trigger GLB preload
    useGLTF.preload('/models/orange-guppy.glb');

    const minDelay = prefersReduced ? 120 : 650;
    const start = performance.now();

    const finish = () => {
      if (!active) return;
      const elapsed = performance.now() - start;
      const remaining = Math.max(0, minDelay - elapsed);
      setTimeout(() => {
        if (!active) return;
        setFading(true);
        setTimeout(() => {
          if (active && onLoaded) onLoaded();
        }, 480);
      }, remaining);
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(finish).catch(finish);
    } else {
      finish();
    }

    // Safety timeout so loader never hangs on slow networks
    const fallbackTimer = setTimeout(finish, 2200);

    return () => {
      active = false;
      clearTimeout(fallbackTimer);
    };
  }, [onLoaded]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading pond environment"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-sapphire-abyss/95 backdrop-blur-md text-softwhite transition-opacity duration-500 select-none ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center space-y-5">
        {/* Minimal water-ripple ring indicator */}
        <div className="relative w-14 h-14 flex items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-aqua/40 animate-ping" style={{ animationDuration: '2s' }} />
          <span className="w-3.5 h-3.5 rounded-full bg-guppy shadow-[0_0_16px_rgba(255,107,26,0.75)]" />
        </div>

        <div className="text-[11px] font-mono tracking-widest text-silver-light uppercase">
          ENTERING BLUE POND
        </div>
      </div>
    </div>
  );
}
