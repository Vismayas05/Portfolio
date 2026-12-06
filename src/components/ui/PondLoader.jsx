import React, { useEffect, useState } from 'react';
import { useGLTF } from '@react-three/drei';

export default function PondLoader({ onLoaded }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    let active = true;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    useGLTF.preload('/models/orange-guppy.glb');

    // Allow visitors to briefly appreciate the circular swimming pond preloader (~1.45s)
    const minDelay = prefersReduced ? 150 : 1450;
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
        }, 520);
      }, remaining);
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(finish).catch(finish);
    } else {
      finish();
    }

    const fallbackTimer = setTimeout(finish, 2600);

    return () => {
      active = false;
      clearTimeout(fallbackTimer);
    };
  }, [onLoaded]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading 3D Blue Pond portfolio"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#07264A] via-[#051B36] to-[#031022] text-softwhite transition-opacity duration-500 select-none ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <style>{`
        @keyframes swimOrbit {
          from { transform: rotate(0deg); }
          to   { transform: rotate(-360deg); }
        }
        @keyframes tailFlutter {
          0%, 100% { transform: rotate(-7deg) scaleY(1); }
          50%      { transform: rotate(8deg) scaleY(0.94); }
        }
        @keyframes rippleExpand {
          0%   { transform: scale(0.75); opacity: 0.55; }
          100% { transform: scale(1.25); opacity: 0; }
        }
        .pond-loader-orbit {
          animation: swimOrbit 2.6s linear infinite;
          transform-origin: 100px 100px;
        }
        .pond-loader-tail {
          animation: tailFlutter 0.55s ease-in-out infinite;
          transform-origin: 105px 30px;
        }
        .pond-loader-ripple {
          animation: rippleExpand 2.2s ease-out infinite;
          transform-origin: 100px 100px;
        }
        @media (prefers-reduced-motion: reduce) {
          .pond-loader-orbit, .pond-loader-tail, .pond-loader-ripple {
            animation: none;
          }
        }
      `}</style>

      <div className="relative flex flex-col items-center space-y-6">
        {/* Circular Pond Water Orbit with Swimming Orange Halfmoon Fish */}
        <svg
          width="200"
          height="200"
          viewBox="0 0 200 200"
          className="overflow-visible drop-shadow-[0_0_24px_rgba(56,189,248,0.22)]"
        >
          <defs>
            <linearGradient id="fishBodyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFA947" />
              <stop offset="55%" stopColor="#FF6B1A" />
              <stop offset="100%" stopColor="#C44406" />
            </linearGradient>
            <linearGradient id="veilGrad" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#C43800" stopOpacity="0.95" />
              <stop offset="65%" stopColor="#FF791A" stopOpacity="0.90" />
              <stop offset="100%" stopColor="#FFE2A8" stopOpacity="0.82" />
            </linearGradient>
            <linearGradient id="trackGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7CE8FF" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#FF8F47" stopOpacity="0.45" />
            </linearGradient>
          </defs>

          {/* Expanding subtle water ripple */}
          <circle
            cx="100"
            cy="100"
            r="68"
            fill="none"
            stroke="#5CE1FF"
            strokeWidth="1"
            className="pond-loader-ripple"
          />

          {/* Calm inner circular pond guide */}
          <circle
            cx="100"
            cy="100"
            r="70"
            fill="none"
            stroke="url(#trackGrad)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <circle
            cx="100"
            cy="100"
            r="46"
            fill="none"
            stroke="#38BDF8"
            strokeOpacity="0.14"
            strokeWidth="1"
          />

          {/* Orbiting Orange Halfmoon Fish swimming counter-clockwise around the circle */}
          <g className="pond-loader-orbit">
            {/* Curved along top tangent (nose pointing left at (74, 30), tail trailing right) */}
            <g transform="translate(0, 0)">
              {/* Wake water trail arc behind fish */}
              <path
                d="M 122 33 Q 146 43 160 66"
                fill="none"
                stroke="#7CE8FF"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeOpacity="0.45"
              />

              {/* Flowing Halfmoon Tail & Veils */}
              <g className="pond-loader-tail">
                <path
                  d="M 104 30 C 118 14, 134 15, 138 25 C 141 31, 139 39, 132 45 C 122 49, 111 40, 104 30 Z"
                  fill="url(#veilGrad)"
                />
                {/* Delicate fin ray accents */}
                <path
                  d="M 105 30 L 134 22 M 105 30 L 136 30 M 105 30 L 131 39"
                  stroke="#FFE2A8"
                  strokeWidth="0.6"
                  strokeOpacity="0.6"
                />
              </g>

              {/* Torso */}
              <path
                d="M 74 30 C 80 23, 94 24, 105 29 C 105 31, 94 36, 80 35 C 76 34, 74 32, 74 30 Z"
                fill="url(#fishBodyGrad)"
              />

              {/* Eye glint */}
              <circle cx="80" cy="29" r="1.4" fill="#050507" />
              <circle cx="79.5" cy="28.6" r="0.45" fill="#FFFFFF" />
            </g>
          </g>
        </svg>

        <div className="text-[11px] font-mono tracking-widest text-aqua-crystal/90 uppercase">
          ENTERING BLUE POND
        </div>
      </div>
    </div>
  );
}
