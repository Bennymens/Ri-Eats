import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { introStatement } from '../data/content';
import './Intro.css';

/** Big statement whose words light up one by one as you scroll. */
export default function Intro() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.intro__word',
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: '.intro__text', start: 'top 80%', end: 'bottom 45%', scrub: true },
        },
      );

      gsap.from('.intro__pill', {
        scale: 0,
        rotate: -20,
        ease: 'back.out(2)',
        stagger: 0.3,
        scrollTrigger: { trigger: '.intro__text', start: 'top 75%', end: 'center 50%', scrub: 1 },
      });

      gsap.from('.intro__meta > *', {
        y: 30,
        autoAlpha: 0,
        stagger: 0.1,
        scrollTrigger: { trigger: '.intro__meta', start: 'top 90%' },
      });
    },
    { scope: root },
  );

  return (
    <section className="intro" id="intro" ref={root}>
      <div className="intro__meta">
        <span className="eyebrow">The kitchen manifesto</span>
        <span className="serif intro__aside">(est. 2019, one hob, no regrets)</span>
      </div>
      <p className="intro__text">
        {introStatement.map((token, i) =>
          typeof token === 'string' ? (
            <span className="intro__word" key={i}>
              {token}{' '}
            </span>
          ) : (
            <span className="intro__word intro__pill-wrap" key={i}>
              <span className="intro__pill">
                <img src={token.src} alt={token.alt} loading="lazy" />
              </span>{' '}
            </span>
          ),
        )}
      </p>
    </section>
  );
}
