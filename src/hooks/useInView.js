import { useState, useEffect, useRef } from 'react';

/**
 * useInView Hook detects whether a DOM element is currently within the viewport.
 * Used to conditionally pause offscreen 3D WebGL render loops, preserving GPU cycles
 * and mobile battery life.
 */
export function useInView(options = { threshold: 0.05, rootMargin: '100px' }) {
  const [isInView, setIsInView] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(entry.isIntersecting);
    }, options);

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [options.threshold, options.rootMargin]);

  return [containerRef, isInView];
}
