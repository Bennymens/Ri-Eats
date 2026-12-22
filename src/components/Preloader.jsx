import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { site } from '../data/content';
import Logo from './Logo';
import './Preloader.css';

const WORDS = ['Boarding', 'Landing', 'Ordering', 'Tasting', 'Rating'];

export default function Preloader({ onComplete }) {
  const root = useRef(null);
  const [done, setDone] = useState(false);
  const callback = useRef(onComplete);
  useEffect(() => {
    callback.current = onComplete;
  }, [onComplete]);

  useGSAP(
    () => {
      const finish = () => callback.current?.();

      if (prefersReducedMotion()) {
        gsap.to(root.current, {
          autoAlpha: 0,
          duration: 0.4,
          delay: 0.3,
          onStart: finish,
          onComplete: () => setDone(true),
        });
        return;
      }

      const num = root.current.querySelector('.preloader__num');
      const counter = { value: 0 };
      const words = gsap.utils.toArray('.preloader__word');
      const step = 0.48;

      const tl = gsap.timeline({ onComplete: () => setDone(true) });

      tl.from('.preloader__brand', { yPercent: 100, duration: 0.8 }, 0)
        .to(
          counter,
          {
            value: 100,
            duration: words.length * step + 0.2,
            ease: 'power2.inOut',
            onUpdate: () => {
              num.textContent = String(Math.round(counter.value)).padStart(3, '0');
            },
          },
          0,
        )
        .fromTo(
          '.preloader__bar span',
          { scaleX: 0 },
          { scaleX: 1, duration: words.length * step + 0.2, ease: 'power2.inOut' },
          0,
        );

      words.forEach((word, i) => {
        const at = i * step;
        tl.fromTo(word, { yPercent: 110 }, { yPercent: 0, duration: 0.45, ease: 'power3.out' }, at);
        if (i < words.length - 1) {
          tl.to(word, { yPercent: -110, duration: 0.4, ease: 'power3.in' }, at + step - 0.05);
        }
      });

      tl.to('.preloader__content', { y: -60, autoAlpha: 0, duration: 0.6, ease: 'power3.in' }, '+=0.15')
        .to('.preloader__layer--front', { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, '-=0.25')
        .to('.preloader__layer--back', { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, '<0.12')
        .call(finish, null, '<0.25');
    },
    { scope: root },
  );

  if (done) return null;

  return (
    <div className="preloader" ref={root} role="status" aria-label="Loading">
      <div className="preloader__layer preloader__layer--back" />
      <div className="preloader__layer preloader__layer--front">
        <div className="preloader__content">
          <div className="preloader__top">
            <span className="preloader__mask">
              <span className="preloader__brand">
                <Logo />
                {site.title}
              </span>
            </span>
            <span className="preloader__note serif">restaurants, plates & places</span>
          </div>

          <div className="preloader__words" aria-hidden="true">
            {WORDS.map((w) => (
              <span className="preloader__word" key={w}>
                {w}
                <span className="serif">…</span>
              </span>
            ))}
          </div>

          <div className="preloader__bottom">
            <div className="preloader__bar">
              <span />
            </div>
            <span className="preloader__num">000</span>
          </div>
        </div>
      </div>
    </div>
  );
}
