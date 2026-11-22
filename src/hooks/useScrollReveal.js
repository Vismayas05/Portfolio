import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * useScrollReveal
 * Robust GSAP ScrollTrigger reveal hook utilizing gsap.context() for clean lifecycle.
 * Ensures elements are never trapped in an invisible state (opacity: 0) on fast scrolls
 * or when prefers-reduced-motion is active.
 *
 * @param {object} options
 * @param {number}  options.y          - Y offset to animate from (default 24)
 * @param {number}  options.duration   - Duration in seconds (default 0.75)
 * @param {number}  options.delay      - Start delay in seconds (default 0)
 * @param {string}  options.start      - ScrollTrigger start (default "top 88%")
 * @param {string}  options.selector   - Optional child selector to stagger
 * @param {number}  options.stagger    - Stagger interval in seconds (default 0.08)
 */
export function useScrollReveal({
  y = 24,
  duration = 0.75,
  delay = 0,
  start = 'top 88%',
  selector = null,
  stagger = 0.08,
} = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect prefers-reduced-motion: leave element untouched and fully visible
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const targets = selector ? el.querySelectorAll(selector) : [el];
      if (!targets || targets.length === 0) return;

      gsap.fromTo(
        targets,
        {
          opacity: 0,
          y,
        },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          stagger: targets.length > 1 ? stagger : 0,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: 'play none none none',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [y, duration, delay, start, selector, stagger]);

  return ref;
}

/**
 * useLineReveal
 * Reveals a decorative architectural guide line via scaleX from 0 to 1.
 */
export function useLineReveal(start = 'top 90%') {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: 'play none none none',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [start]);

  return ref;
}
