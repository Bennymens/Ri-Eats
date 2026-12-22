import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { featuredPlates } from '../data/content';
import { allRestaurants, formatPrice, openCountryOnMap } from '../data/world';
import './FeaturedPlates.css';

/** Pinned section: vertical scroll drives a horizontal track of restaurant plates. */
export default function FeaturedPlates() {
  const root = useRef(null);
  const track = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();

      mm.add('(min-width: 900px)', () => {
        const distance = () => track.current.scrollWidth - window.innerWidth;

        const scroller = gsap.to(track.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        gsap.to('.featured__progress span', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        gsap.utils.toArray('.recipe-card').forEach((card) => {
          // Cards tilt and settle as they slide in from the right.
          gsap.from(card, {
            rotate: 7,
            yPercent: 12,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              containerAnimation: scroller,
              start: 'left right',
              end: 'left 55%',
              scrub: true,
            },
          });
          // Image drifts inside its frame for depth.
          gsap.fromTo(
            card.querySelector('.recipe-card__media img'),
            { xPercent: -10 },
            {
              xPercent: 10,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                containerAnimation: scroller,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            },
          );
        });

        gsap.from('.featured__intro-title .line > span', {
          yPercent: 110,
          stagger: 0.1,
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: { trigger: root.current, start: 'top 70%' },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section className="featured" id="plates" ref={root}>
      <div className="featured__track" ref={track}>
        <div className="featured__intro">
          <span className="eyebrow">Recent plates</span>
          <h2 className="featured__intro-title section-title">
            <span className="line">
              <span>Fresh</span>
            </span>
            <span className="line">
              <span>
                off <span className="serif">the</span>
              </span>
            </span>
            <span className="line">
              <span>plane.</span>
            </span>
          </h2>
          <p>Five plates I still think about. Scroll on, then go book a table.</p>
        </div>

        {featuredPlates.map((p, i) => (
          <article className="recipe-card" style={{ '--card-bg': p.color }} key={p.id}>
            <a
              href="#map"
              className="recipe-card__link"
              data-cursor="Map it"
              aria-label={`${p.title} at ${p.name}, ${p.city}. Show on the map.`}
              onClick={(e) => {
                e.preventDefault();
                openCountryOnMap(p.countryId);
              }}
            />
            <div className="recipe-card__top">
              <span className="recipe-card__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="recipe-card__tag">{p.country}</span>
            </div>
            <div className="recipe-card__media">
              <img src={p.image} alt={p.title} loading="lazy" />
            </div>
            <h3 className="recipe-card__title">{p.title}</h3>
            <p className="recipe-card__blurb">
              at <strong>{p.name}</strong>, {p.city}
            </p>
            <div className="recipe-card__meta">
              <span>★ {p.rating.toFixed(1)}</span>
              <span>~{formatPrice(p.currency, p.spend)} pp</span>
            </div>
          </article>
        ))}

        <div className="featured__outro">
          <p className="section-title">
            {allRestaurants.length} tables <span className="serif">on the</span> map.
          </p>
          <a href="#map" className="pill pill--light">
            Spin the globe <span className="arrow">→</span>
          </a>
        </div>
      </div>
      <div className="featured__progress" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}
