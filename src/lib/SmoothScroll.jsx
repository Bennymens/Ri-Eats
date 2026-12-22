import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap';

const LenisContext = createContext(null);

export function SmoothScroll({ children, paused }) {
  const [lenis, setLenis] = useState(null);
  const pausedRef = useRef(paused);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const instance = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true, anchors: true });
    instance.on('scroll', ScrollTrigger.update);
    const tick = (time) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    if (pausedRef.current) instance.stop();
    setLenis(instance);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  useEffect(() => {
    if (!lenis) return;
    if (paused) lenis.stop();
    else lenis.start();
  }, [paused, lenis]);

  // Lock native scroll too (covers reduced-motion mode with no Lenis).
  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', !!paused);
  }, [paused]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/** Scroll to a selector or element, smoothly when Lenis is active. */
export function useScrollTo() {
  const lenis = useContext(LenisContext);
  return useCallback((target) => {
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
    } else {
      const el = typeof target === 'string' ? document.querySelector(target) : target;
      if (el?.scrollIntoView) el.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [lenis]);
}

/**
 * Jump to the top with no animation, for page changes. Going through Lenis
 * cancels any glide in progress, which would otherwise carry on into the new
 * page and drop the visitor at its footer.
 */
export function useJumpToTop() {
  const lenis = useContext(LenisContext);
  return useCallback(() => {
    if (lenis) {
      lenis.resize();
      lenis.scrollTo(0, { immediate: true, force: true });
    }
    window.scrollTo(0, 0);
  }, [lenis]);
}
