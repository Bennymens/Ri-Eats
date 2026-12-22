import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap';
import './Marquee.css';

const Star = () => (
  <svg className="marquee__star" viewBox="0 0 100 100" aria-hidden="true">
    <path d="M50 0 C55 35 65 45 100 50 C65 55 55 65 50 100 C45 65 35 55 0 50 C35 45 45 35 50 0Z" />
  </svg>
);

function Row({ words, variant }) {
  const group = (copy) => (
    <div className="marquee__group" aria-hidden={copy > 0} key={copy}>
      {words.map((w) => (
        <span className="marquee__item" key={w}>
          {w}
          <Star />
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee__row marquee__row--${variant}`}>
      <div className="marquee__track">{[0, 1].map(group)}</div>
    </div>
  );
}

/** Two crossing "tape" marquees whose speed and direction follow scroll velocity. */
export default function Marquee({ words }) {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tracks = gsap.utils.toArray('.marquee__track');

      const tweens = tracks.map((track, i) => {
        const sign = i === 0 ? 1 : -1;
        const tween = gsap.fromTo(
          track,
          { xPercent: sign === 1 ? 0 : -50 },
          { xPercent: sign === 1 ? -50 : 0, duration: 28, ease: 'none', repeat: -1 },
        );
        // Start deep into the loop so reversing never hits time 0.
        tween.totalTime(tween.duration() * 500);
        return tween;
      });

      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 250, 6);
          tweens.forEach((tween) => {
            gsap.to(tween, {
              timeScale: self.direction * boost,
              duration: 0.25,
              overwrite: true,
              onComplete: () => gsap.to(tween, { timeScale: self.direction, duration: 1.2, ease: 'power2.out' }),
            });
          });
        },
      });
    },
    { scope: root },
  );

  return (
    <section className="marquee" ref={root} aria-label={words.join(', ')}>
      <Row words={words} variant="a" />
      <Row words={[...words].reverse()} variant="b" />
    </section>
  );
}
