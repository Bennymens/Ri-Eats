import { useRef } from 'react';
import { gsap, SplitText, useGSAP, prefersReducedMotion, isFinePointer } from '../lib/gsap';
import { useScrollTo } from '../lib/SmoothScroll';
import { heroImages, site } from '../data/content';
import Sticker from './Sticker';
import './Hero.css';

export default function Hero({ ready }) {
  const root = useRef(null);
  const scrollTo = useScrollTo();

  useGSAP(
    () => {
      if (!ready || prefersReducedMotion()) return;

      const split = SplitText.create('.hero__title-line', { type: 'chars', mask: 'chars' });
      const images = gsap.utils.toArray('.hero__img');

      // 1. Entrance
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .from(split.chars, { yPercent: 120, rotate: 6, duration: 1.4, stagger: 0.045 }, 0.1)
        .from(
          '.hero__img-inner',
          {
            scale: 0,
            rotate: () => gsap.utils.random(-25, 25),
            duration: 1.5,
            stagger: 0.1,
            ease: 'back.out(1.4)',
          },
          0.35,
        )
        .from('.hero__sticker', { scale: 0, rotate: -180, duration: 1.4, ease: 'back.out(1.6)' }, 0.7)
        .from('.hero__reveal', { y: 40, autoAlpha: 0, duration: 1.1, stagger: 0.08 }, 0.6);

      // 2. Scroll-out parallax
      const scrollTl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      scrollTl.to('.hero__title', { yPercent: 35, scale: 0.9, ease: 'none' }, 0);
      images.forEach((el) => {
        const depth = Number(el.dataset.depth);
        scrollTl.to(el, { y: -260 * depth, rotate: depth * 8, ease: 'none' }, 0);
      });
      scrollTl.to('.hero__sticker', { y: -200, rotate: 120, ease: 'none' }, 0);

      // 3. Pointer parallax on inner wrappers (so it never fights the scroll tween)
      if (!isFinePointer()) return;
      const movers = images.map((el) => {
        const inner = el.querySelector('.hero__img-inner');
        return {
          depth: Number(el.dataset.depth),
          x: gsap.quickTo(inner, 'x', { duration: 1.2, ease: 'power3' }),
          y: gsap.quickTo(inner, 'y', { duration: 1.2, ease: 'power3' }),
        };
      });
      const onMove = (e) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        movers.forEach((m) => {
          m.x(nx * 60 * m.depth);
          m.y(ny * 60 * m.depth);
        });
      };
      window.addEventListener('pointermove', onMove);
      return () => window.removeEventListener('pointermove', onMove);
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero__images" aria-hidden="true">
        {heroImages.map((img, i) => (
          <div className={`hero__img hero__img--${i + 1}`} data-depth={img.depth} key={img.src}>
            <div className="hero__img-inner">
              <img src={img.src} alt="" />
            </div>
          </div>
        ))}
      </div>

      <p className="hero__eyebrow eyebrow hero__reveal">Restaurants · Plates · Places</p>

      <h1 className="hero__title">
        <span className="visually-hidden">
          {site.fullName} eats the world. {site.title}
        </span>
        <span className="hero__title-line" aria-hidden="true">
          {site.fullName}
        </span>
        <span className="hero__title-line hero__title-line--2" aria-hidden="true">
          eats the world.
        </span>
      </h1>

      <Sticker className="hero__sticker" text="Window seat, always" />

      <div className="hero__bottom">
        <p className="hero__tagline hero__reveal">
          Restaurants, plates & places, <span className="serif">one table at a time.</span>
        </p>
        <button className="hero__scroll hero__reveal" onClick={() => scrollTo('#intro')} aria-label="Scroll to content">
          <span>Scroll</span>
          <span className="hero__scroll-line" />
        </button>
        <a
          href="#map"
          className="pill hero__reveal"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('#map');
          }}
        >
          Spin the globe <span className="arrow">→</span>
        </a>
      </div>
    </section>
  );
}
