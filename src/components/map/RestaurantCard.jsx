import { useEffect, useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/gsap';
import { formatPrice } from '../../data/world';

function Stars({ value }) {
  return (
    <span className="rcard__stars" aria-label={`Rated ${value} out of 5`}>
      <span className="rcard__stars-track" aria-hidden="true">
        ★★★★★
        <span className="rcard__stars-fill" style={{ width: `${(value / 5) * 100}%` }}>
          ★★★★★
        </span>
      </span>
      <strong>{value.toFixed(1)}</strong>
    </span>
  );
}

/** Slide-in drawer: photo, rating, price, Rima's note and the menu with prices. */
export default function RestaurantCard({ restaurant: r, currency, onClose }) {
  const root = useRef(null);
  const closeBtn = useRef(null);

  const { contextSafe } = useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap
        .timeline()
        .from(root.current, { xPercent: 105, duration: 0.8, ease: 'expo.out' })
        .from('.rcard__media img', { scale: 1.3, duration: 1.2, ease: 'expo.out' }, 0)
        .from('.rcard__reveal', { y: 24, autoAlpha: 0, stagger: 0.05, duration: 0.6 }, 0.2);
    },
    { scope: root, dependencies: [r.id] },
  );

  const close = contextSafe(() => {
    if (prefersReducedMotion()) return onClose();
    gsap.to(root.current, { xPercent: 105, duration: 0.5, ease: 'power3.in', onComplete: onClose });
  });

  const closeRef = useRef(close);
  useEffect(() => {
    closeRef.current = close;
  });

  useEffect(() => {
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (e) => e.key === 'Escape' && closeRef.current();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [r.id]);

  return (
    <aside className="rcard" ref={root} role="dialog" aria-modal="false" aria-label={`${r.name} menu`} data-lenis-prevent>
      <div className="rcard__media">
        <img src={r.image} alt={`Food at ${r.name}`} />
        <button className="rcard__close" onClick={close} ref={closeBtn} aria-label="Close restaurant">
          ×
        </button>
        <span className="rcard__badge">{r.cuisine}</span>
      </div>

      <div className="rcard__body">
        <p className="rcard__where rcard__reveal">
          {r.city} · Visited {r.visitedOn}
        </p>
        <h3 className="rcard__name rcard__reveal">{r.name}</h3>

        <div className="rcard__facts rcard__reveal">
          <Stars value={r.rating} />
          <span className="rcard__price" aria-label={`Price level ${r.priceLevel} of 4`}>
            {'$$$$'.split('').map((d, i) => (
              <span key={i} className={i < r.priceLevel ? 'is-on' : ''}>
                {d}
              </span>
            ))}
          </span>
          <span className="rcard__spend">~{formatPrice(currency, r.spend)} pp</span>
        </div>

        <blockquote className="rcard__note rcard__reveal">
          <span className="serif">“</span>
          {r.note}
        </blockquote>

        <h4 className="rcard__menu-title rcard__reveal">What I ordered</h4>
        <ul className="rcard__menu">
          {r.menu.map((item) => (
            <li key={item.name} className={`rcard__item rcard__reveal ${item.must ? 'is-must' : ''}`}>
              <span className="rcard__item-name">
                {item.name}
                {item.must && <em className="rcard__must">Must order</em>}
              </span>
              <span className="rcard__dots" aria-hidden="true" />
              <span className="rcard__item-price">{formatPrice(currency, item.price)}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
