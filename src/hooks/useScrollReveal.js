import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * useScrollReveal
 * Attaches a GSAP ScrollTrigger fade-and-slide-up reveal to the returned ref.
 * Respects prefers-reduced-motion — skips animation if the user prefers it.
 *
 * @param {object} options
 * @param {number}  options.y          - Y offset to animate from (default 32)
 * @param {number}  options.duration   - Duration in seconds (default 0.75)
 * @param {number}  options.delay      - Stagger delay in seconds (default 0)
 * @param {string}  options.start      - ScrollTrigger start (default "top 85%")
 * @param {string}  options.selector   - Child selector to stagger (default null = animate root)
 * @param {number}  options.stagger    - Stagger between children (default 0.08)
 */
export function useScrollReveal({
  y = 32,
  duration = 0.75,
  delay = 0,
  start = 'top 85%',
  selector = null,
  stagger = 0.08,
} = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect prefers-reduced-motion
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const targets = selector ? el.querySelectorAll(selector) : [el];
    if (!targets || targets.length === 0) return;

    gsap.set(targets, { opacity: 0, y });

    const tween = gsap.to(targets, {
      opacity: 1,
      y: 0,
      duration,
      delay,
      stagger: targets.length > 1 ? stagger : 0,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start,
        toggleActions: 'play none none none',
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return ref;
}

/**
 * useLineReveal
 * Reveals a horizontal line by animating its scaleX from 0 to 1.
 */
export function useLineReveal(start = 'top 90%') {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.set(el, { scaleX: 0, transformOrigin: 'left center' });
    const tween = gsap.to(el, {
      scaleX: 1,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start, toggleActions: 'play none none none' },
    });

    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, []);

  return ref;
}
