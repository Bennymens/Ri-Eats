import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { citiesOf, countries } from '../data/world';
import { placeHref, placesHref } from '../lib/router';
import './Places.css';

/**
 * Pinned scene: a cabin wall with an aeroplane window. Scrolling lifts the
 * shade, then flies "through" the window into the clouds video, where the
 * countries Rima has eaten through appear as passport stamps.
 */
export default function Places() {
  const root = useRef(null);
  const video = useRef(null);

  useGSAP(
    () => {
      // Only spend battery on the video while it's on screen.
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: ({ isActive }) => {
          const v = video.current;
          if (!v) return;
          if (isActive) v.play().catch(() => {});
          else v.pause();
        },
      });

      if (prefersReducedMotion()) {
        root.current.classList.add('is-static');
        return;
      }

      const mm = gsap.matchMedia();
      mm.add({ isMobile: '(max-width: 700px)', isDesktop: '(min-width: 701px)' }, (ctx) => {
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: '+=260%',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        });

        tl.to('.places__shade', { yPercent: -101, duration: 1, ease: 'power1.inOut' })
          .to('.places__wall-copy', { autoAlpha: 0, x: -40, duration: 0.5 }, 0.55)
          .to('.places__sign', { autoAlpha: 0, duration: 0.3 }, 0.55)
          .fromTo('.places__video', { scale: 1.25 }, { scale: 1, duration: 2.2 }, 0.9)
          .to('.places__window', { scale: ctx.conditions.isMobile ? 9 : 14, duration: 1.6, ease: 'power2.in' }, 1.1)
          .from('.places__content > *', { y: 60, autoAlpha: 0, stagger: 0.12, duration: 0.6, ease: 'power2.out' }, 2.4)
          .from('.stamp', { scale: 1.6, autoAlpha: 0, rotate: () => gsap.utils.random(-25, 25), stagger: 0.08, duration: 0.5, ease: 'back.out(2)' }, 2.7)
          .to({}, { duration: 0.6 }); // hold at the end before un-pinning
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section className="places" id="places" ref={root}>
      <video
        ref={video}
        className="places__video"
        src="/media/clouds.mp4"
        poster="/media/clouds-poster.jpg"
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="places__tint" aria-hidden="true" />

      <div className="places__content">
        <span className="eyebrow">Places</span>
        <h2 className="places__title">
          {countries.length} countries, <span className="serif">one</span> appetite.
        </h2>
        <p className="places__copy">Every stamp is a country I flew to for a table. Tap one to see where I ate.</p>
        <ul className="places__stamps">
          {countries.map((c, i) => (
            <li key={c.id}>
              <a href={placeHref(c.slug)} className={`stamp stamp--${(i % 4) + 1}`} data-cursor="Visit">
                <span className="stamp__top">Visited · {c.visited}</span>
                <span className="stamp__name">{c.name}</span>
                <span className="stamp__meta">
                  {c.restaurants.length} restaurants · {citiesOf(c).join(', ')}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a href={placesHref()} className="pill pill--light">
          All places <span className="arrow">→</span>
        </a>
      </div>

      <div className="places__cabin" aria-hidden="true">
        <div className="places__wall-copy">
          <span className="places__seat">Row 12 · Seat A</span>
          <p>
            Window seat, <span className="serif">always.</span>
          </p>
          <span className="places__scroll">Scroll to lift the shade ↓</span>
        </div>
        <div className="places__window">
          <div className="places__shade">
            <span className="places__shade-handle" />
          </div>
        </div>
        <span className="places__sign">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path
              fill="currentColor"
              d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"
            />
          </svg>
          Fasten seatbelt
        </span>
      </div>
    </section>
  );
}
