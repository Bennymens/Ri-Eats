import { useRef } from 'react';
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { about, site, stats } from '../data/content';
import Sticker from './Sticker';
import './About.css';

const format = (value, decimals = 0) => value.toFixed(decimals);

export default function About() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // Photo: wipe-up reveal with a slow zoom-out.
      gsap
        .timeline({ scrollTrigger: { trigger: '.about__media', start: 'top 85%', end: 'top 25%', scrub: 1 } })
        .fromTo('.about__frame', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 32px 32px)' }, { clipPath: 'inset(0% 0% 0% 0% round 999px 999px 32px 32px)', ease: 'none' })
        .fromTo('.about__frame img', { scale: 1.4 }, { scale: 1, ease: 'none' }, 0);

      gsap.to('.about__sticker', {
        y: -120,
        rotate: 90,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
      });

      const split = SplitText.create('.about__heading', { type: 'words,chars', mask: 'words' });
      gsap.from(split.chars, {
        yPercent: 110,
        stagger: 0.025,
        duration: 1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.about__heading', start: 'top 80%' },
      });

      gsap.from('.about__body p, .about__sign', {
        y: 30,
        autoAlpha: 0,
        stagger: 0.12,
        scrollTrigger: { trigger: '.about__body', start: 'top 80%' },
      });

      // Stats count up once.
      gsap.utils.toArray('.stat').forEach((el, i) => {
        const num = el.querySelector('.stat__num');
        const target = Number(num.dataset.value);
        const decimals = Number(num.dataset.decimals || 0);
        const counter = { v: 0 };
        gsap.from(el, {
          y: 50,
          autoAlpha: 0,
          delay: i * 0.1,
          scrollTrigger: { trigger: '.about__stats', start: 'top 85%' },
        });
        gsap.to(counter, {
          v: target,
          duration: 2,
          delay: i * 0.1,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.about__stats', start: 'top 85%' },
          onUpdate: () => {
            num.textContent = format(counter.v, decimals);
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section className="about" id="about" ref={root}>
      <div className="about__grid">
        <div className="about__media">
          <div className="about__frame">
            <img src={site.portrait} alt="Rima twirling a forkful of spaghetti at a restaurant table" loading="lazy" />
          </div>
          <Sticker className="about__sticker" text="Honest ratings only" color="var(--tomato)" textColor="var(--cream)" />
        </div>

        <div className="about__body">
          <span className="eyebrow">About</span>
          <h2 className="about__heading">{about.heading}</h2>
          {about.body.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
          <p className="about__sign serif">— with sauce on my sleeve, Ri.</p>
        </div>
      </div>

      <ul className="about__stats">
        {stats.map((s) => (
          <li className="stat" key={s.label}>
            <span className="stat__value">
              <span className="stat__num" data-value={s.value} data-decimals={s.decimals || 0}>
                {format(s.value, s.decimals || 0)}
              </span>
              {s.suffix}
            </span>
            <span className="stat__label">{s.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
