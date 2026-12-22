import { useRef, useState } from 'react';
import { gsap, SplitText, useGSAP, prefersReducedMotion, isFinePointer } from '../lib/gsap';
import './Newsletter.css';

const FLOATERS = [
  { src: '/images/french-toast.jpg', cls: 'nl__float--1' },
  { src: '/images/bbq-pizza.jpg', cls: 'nl__float--2' },
  { src: '/images/meatballs.jpg', cls: 'nl__float--3' },
];

export default function Newsletter() {
  const root = useRef(null);
  const [sent, setSent] = useState(false);

  const { contextSafe } = useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const split = SplitText.create('.nl__title', { type: 'lines,words', mask: 'lines' });
      gsap.from(split.words, {
        yPercent: 120,
        stagger: 0.04,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.nl__title', start: 'top 80%' },
      });

      gsap.utils.toArray('.nl__float').forEach((el, i) => {
        gsap.from(el, {
          scale: 0,
          rotate: i % 2 ? 30 : -30,
          ease: 'back.out(1.6)',
          duration: 1.2,
          delay: i * 0.12,
          scrollTrigger: { trigger: root.current, start: 'top 70%' },
        });
        // Gentle, endless bobbing on an inner wrapper.
        gsap.to(el.firstChild, {
          y: gsap.utils.random(-25, -12),
          rotate: gsap.utils.random(-6, 6),
          duration: gsap.utils.random(2.2, 3.2),
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
      });
    },
    { scope: root },
  );

  // Magnetic submit button.
  const onBtnMove = contextSafe((e) => {
    if (!isFinePointer() || prefersReducedMotion()) return;
    const btn = e.currentTarget;
    const r = btn.getBoundingClientRect();
    gsap.to(btn, {
      x: (e.clientX - (r.left + r.width / 2)) * 0.35,
      y: (e.clientY - (r.top + r.height / 2)) * 0.35,
      duration: 0.4,
    });
  });
  const onBtnLeave = contextSafe((e) => {
    gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' });
  });

  const onSubmit = contextSafe((e) => {
    e.preventDefault();
    // Hook this up to your email provider (ConvertKit, Mailchimp, Beehiiv…).
    gsap.to('.nl__form', {
      autoAlpha: 0,
      y: -20,
      duration: 0.4,
      onComplete: () => setSent(true),
    });
  });

  useGSAP(
    () => {
      if (sent) gsap.from('.nl__thanks', { scale: 0.6, autoAlpha: 0, duration: 0.9, ease: 'back.out(1.8)' });
    },
    { scope: root, dependencies: [sent] },
  );

  return (
    <section className="nl" id="newsletter" ref={root}>
      {FLOATERS.map((f) => (
        <div className={`nl__float ${f.cls}`} key={f.src} aria-hidden="true">
          <div>
            <img src={f.src} alt="" loading="lazy" />
          </div>
        </div>
      ))}

      <div className="nl__inner">
        <span className="eyebrow">The boarding pass</span>
        <h2 className="nl__title">
          Where to eat, <span className="serif">before you</span> land.
        </h2>
        <p className="nl__copy">One restaurant pick a week from wherever I’ve just landed, with the menu, prices and an honest rating.</p>

        {sent ? (
          <p className="nl__thanks" role="status">
            You’re on the list. <span className="serif">Bon appétit.</span>
          </p>
        ) : (
          <form className="nl__form" onSubmit={onSubmit}>
            <label htmlFor="nl-email" className="visually-hidden">
              Email address
            </label>
            <input id="nl-email" type="email" required placeholder="your@email.com" autoComplete="email" />
            <button type="submit" className="pill nl__btn" onPointerMove={onBtnMove} onPointerLeave={onBtnLeave}>
              Subscribe <span className="arrow">→</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
