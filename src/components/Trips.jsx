import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { site, trips } from '../data/content';
import './Trips.css';

const STATUS = {
  booked: { label: 'Booked', className: 'pill events__pill--hot', link: false },
  recs: { label: 'Send me recs', className: 'pill pill--light', link: true },
  dreaming: { label: 'Dreaming', className: 'pill pill--outline is-disabled', link: false },
};

/** Upcoming trips, laid out like a tour list. */
export default function Trips() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from('.events__title .line > span', {
        yPercent: 110,
        stagger: 0.1,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.events__title', start: 'top 80%' },
      });

      gsap.utils.toArray('.events__row').forEach((row) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 90%' } });
        tl.from(row.querySelector('.events__rule'), { scaleX: 0, duration: 1.2, ease: 'expo.inOut' })
          .from(row.querySelectorAll('.events__cell'), { y: 40, autoAlpha: 0, stagger: 0.06, duration: 0.8 }, 0.25)
          .from(row.querySelector('.events__plane'), { x: -80, autoAlpha: 0, duration: 1.2, ease: 'power3.out' }, 0.2);
      });
    },
    { scope: root },
  );

  return (
    <section className="events" id="trips" ref={root}>
      <div className="events__head">
        <h2 className="events__title section-title">
          <span className="line">
            <span>Next</span>
          </span>
          <span className="line">
            <span>
              stops <span className="serif">on the menu</span>
            </span>
          </span>
        </h2>
        <p className="events__intro">
          Where I’m flying next. Know a table I can’t miss? Send it over. The best recommendations end up on the map.
        </p>
      </div>

      <ul className="events__list">
        {trips.map((t) => {
          const status = STATUS[t.status];
          return (
            <li className="events__row" key={t.date + t.city}>
              <span className="events__rule" aria-hidden="true" />
              <span className="events__cell events__date">
                {t.date}
                <em className="serif">{t.year}</em>
              </span>
              <span className="events__cell events__city">
                <span className="events__plane" aria-hidden="true">
                  ✈
                </span>
                {t.city}
              </span>
              <span className="events__cell events__venue">{t.country}</span>
              <span className="events__cell events__action">
                {status.link ? (
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent(`Restaurant recs for ${t.city}`)}`}
                    className={status.className}
                  >
                    {status.label} <span className="arrow">→</span>
                  </a>
                ) : (
                  <span className={status.className}>{status.label}</span>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
