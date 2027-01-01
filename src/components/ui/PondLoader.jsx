import React, { useEffect, useState } from 'react';
import { useGLTF, useProgress } from '@react-three/drei';
import { KOI_MODEL_URL } from '../canvas/KoiFishSchool';

export default function PondLoader({ onLoaded }) {
  const { active, progress, errors } = useProgress();
  const [fading, setFading] = useState(false);
  const [fontsReady, setFontsReady] = useState(false);
  const [forceReady, setForceReady] = useState(false);

  useEffect(() => {
    useGLTF.preload(KOI_MODEL_URL);

    let mounted = true;
    if (document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          if (mounted) setFontsReady(true);
        })
        .catch(() => {
          if (mounted) setFontsReady(true);
        });
    } else {
      setFontsReady(true);
    }

    // Safety ceiling so visitors are never trapped on a blank/loading screen
    const safetyTimer = setTimeout(() => {
      if (mounted) setForceReady(true);
    }, 3200);

    return () => {
      mounted = false;
      clearTimeout(safetyTimer);
    };
  }, []);

  useEffect(() => {
    const assetsReady = (!active && progress >= 100) || (errors && errors.length > 0);
    if ((assetsReady && fontsReady) || forceReady) {
      const fadeTimer = setTimeout(() => {
        setFading(true);
        const doneTimer = setTimeout(() => {
          if (onLoaded) onLoaded();
        }, 420);
        return () => clearTimeout(doneTimer);
      }, 160);
      return () => clearTimeout(fadeTimer);
    }
  }, [active, progress, errors, fontsReady, forceReady, onLoaded]);

  const displayProgress = forceReady ? 100 : Math.min(100, Math.round(progress));

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading 3D Koi Pond portfolio"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#072118] via-[#051811] to-[#030F0A] text-softwhite transition-opacity duration-500 select-none ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <style>{`
        @keyframes pondRippleExpand {
          0%   { transform: scale(0.7); opacity: 0.55; }
          100% { transform: scale(1.35); opacity: 0; }
        }
        .loader-ripple-1 {
          animation: pondRippleExpand 2.4s ease-out infinite;
          transform-origin: center;
        }
        .loader-ripple-2 {
          animation: pondRippleExpand 2.4s ease-out 1.1s infinite;
          transform-origin: center;
        }
        @media (prefers-reduced-motion: reduce) {
          .loader-ripple-1, .loader-ripple-2 { animation: none; }
        }
      `}</style>

      <div className="relative flex flex-col items-center space-y-6 px-6 text-center">
        <div className="relative w-28 h-28 flex items-center justify-center">
          <svg
            width="112"
            height="112"
            viewBox="0 0 112 112"
            className="overflow-visible"
            aria-hidden="true"
          >
            <circle
              cx="56"
              cy="56"
              r="36"
              fill="none"
              stroke="#D4A853"
              strokeOpacity="0.45"
              strokeWidth="1"
              className="loader-ripple-1"
            />
            <circle
              cx="56"
              cy="56"
              r="36"
              fill="none"
              stroke="#5E8C76"
              strokeOpacity="0.4"
              strokeWidth="1"
              className="loader-ripple-2"
            />
            <circle
              cx="56"
              cy="56"
              r="28"
              fill="rgba(8, 38, 27, 0.7)"
              stroke="rgba(212, 168, 83, 0.35)"
              strokeWidth="1"
            />
          </svg>
          <span className="absolute font-serif italic text-xl text-gold-light tracking-wide">
            VS
          </span>
        </div>

        <div className="space-y-2.5 w-52">
          <div className="flex items-center justify-between text-[11px] font-mono tracking-widest text-sage-muted uppercase">
            <span>Entering Pond</span>
            <span className="text-gold-light">{displayProgress}%</span>
          </div>
          <div className="w-full h-[1.5px] bg-pond-forest/70 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-pond-sage via-gold to-gold-light transition-all duration-300"
              style={{ width: `${displayProgress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
