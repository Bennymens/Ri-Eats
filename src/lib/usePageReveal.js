import { gsap, useGSAP, prefersReducedMotion } from './gsap';

/**
 * Shared entrance for the plate and place pages: the header staggers in,
 * the hero wipes open and every [data-reveal] block rises as it scrolls in.
 */
export function usePageReveal(root, key) {
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const head = gsap.utils.toArray('[data-reveal-head] > *');
      if (head.length) {
        gsap.from(head, { y: 32, autoAlpha: 0, stagger: 0.08, duration: 0.85, ease: 'expo.out' });
      }

      const hero = gsap.utils.toArray('[data-reveal-hero]');
      if (hero.length) {
        gsap.fromTo(
          hero,
          { clipPath: 'inset(10% 10% 10% 10% round 32px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 32px)', duration: 1.3, ease: 'expo.out', delay: 0.15 },
        );
      }

      gsap.utils.toArray('[data-reveal]').forEach((block) => {
        gsap.from(block, {
          y: 28,
          autoAlpha: 0,
          duration: 0.8,
          scrollTrigger: { trigger: block, start: 'top 88%' },
        });
      });
    },
    { scope: root, dependencies: [key], revertOnUpdate: true },
  );
}
