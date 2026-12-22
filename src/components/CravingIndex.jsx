import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion, isFinePointer } from '../lib/gsap';
import { cravingIndex } from '../data/content';
import './CravingIndex.css';

/** A big hover list: a photo follows the pointer and swaps per craving. */
export default function CravingIndex() {
  const root = useRef(null);
  const preview = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from('.index__row', {
        yPercent: 60,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 1,
        scrollTrigger: { trigger: '.index__list', start: 'top 80%' },
      });

      gsap.from('.index__head .section-title', {
        yPercent: 40,
        autoAlpha: 0,
        duration: 1.2,
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      });

      if (!isFinePointer()) return;

      const section = root.current;
      const card = preview.current;
      const imgs = card.querySelectorAll('img');
      const rows = gsap.utils.toArray('.index__row');
      const list = section.querySelector('.index__list');
      const xTo = gsap.quickTo(card, 'x', { duration: 0.6, ease: 'power3' });
      const yTo = gsap.quickTo(card, 'y', { duration: 0.6, ease: 'power3' });

      const onMove = (e) => {
        const bounds = section.getBoundingClientRect();
        xTo(e.clientX - bounds.left);
        yTo(e.clientY - bounds.top);
      };
      const enterHandlers = rows.map((row, i) => {
        const fn = () => {
          gsap.to(imgs, { autoAlpha: (j) => (j === i ? 1 : 0), scale: (j) => (j === i ? 1 : 1.15), duration: 0.5, overwrite: true });
          gsap.to(card, { scale: 1, autoAlpha: 1, rotate: gsap.utils.random(-8, 8), duration: 0.5, ease: 'back.out(1.7)' });
        };
        row.addEventListener('pointerenter', fn);
        return fn;
      });
      const onLeave = () => gsap.to(card, { scale: 0.4, autoAlpha: 0, duration: 0.35 });

      section.addEventListener('pointermove', onMove);
      list.addEventListener('pointerleave', onLeave);
      return () => {
        section.removeEventListener('pointermove', onMove);
        list.removeEventListener('pointerleave', onLeave);
        rows.forEach((row, i) => row.removeEventListener('pointerenter', enterHandlers[i]));
      };
    },
    { scope: root },
  );

  return (
    <section className="index" id="cravings" ref={root}>
      <div className="index__head">
        <span className="eyebrow">By craving</span>
        <h2 className="section-title">
          What are we <span className="serif">craving?</span>
        </h2>
      </div>

      <ul className="index__list">
        {cravingIndex.map((row, i) => (
          <li key={row.label}>
            <a href="#" className="index__row" onClick={(e) => e.preventDefault()} data-cursor="Explore">
              <span className="index__num serif">{String(i + 1).padStart(2, '0')}</span>
              <span className="index__label">{row.label}</span>
              <span className="index__count">{row.count} places</span>
              <span className="index__arrow" aria-hidden="true">
                →
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="index__preview" ref={preview} aria-hidden="true">
        {cravingIndex.map((row) => (
          <img src={row.image} alt="" key={row.label} loading="lazy" />
        ))}
      </div>
    </section>
  );
}
