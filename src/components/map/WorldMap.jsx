import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../../lib/gsap';
import { useScrollTo } from '../../lib/SmoothScroll';
import { countries } from '../../data/world';
import { loadLand50 } from './geo';
import Globe from './Globe';
import CountryMap from './CountryMap';
import RestaurantCard from './RestaurantCard';
import './WorldMap.css';

/**
 * Globe → country → restaurant explorer.
 * Tap a country pin: the globe rotates, dives in, and swaps to a flat map of
 * that country. Tap a restaurant pin: a drawer opens with the menu and prices.
 */
export default function WorldMap() {
  const root = useRef(null);
  const globe = useRef(null);
  const busy = useRef(false);
  const [countryId, setCountryId] = useState(null);
  const [restaurantId, setRestaurantId] = useState(null);
  const [hoverId, setHoverId] = useState(null);
  const [land50, setLand50] = useState(null);
  const scrollTo = useScrollTo();

  const country = countries.find((c) => c.id === countryId) ?? null;
  const restaurant = country?.restaurants.find((r) => r.id === restaurantId) ?? null;

  const ensureLand = useCallback(() => {
    loadLand50().then(setLand50);
  }, []);

  const { contextSafe } = useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => globe.current?.setInView(self.isActive),
        onEnter: ensureLand,
      });

      if (prefersReducedMotion()) return;
      gsap.from('.map__title .line > span', {
        yPercent: 110,
        stagger: 0.1,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.map__title', start: 'top 80%' },
      });
      gsap.from('.map__stage', {
        scale: 0.85,
        autoAlpha: 0,
        duration: 1.4,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.map__stage', start: 'top 85%' },
      });
    },
    { scope: root },
  );

  const openCountry = contextSafe(async (c) => {
    if (busy.current) return;
    ensureLand();
    setRestaurantId(null);

    if (countryId) {
      // Already zoomed in: just swap countries.
      setCountryId(c.id);
      return;
    }
    busy.current = true;
    if (!prefersReducedMotion()) {
      await globe.current.zoomInto(c);
      await gsap.to('.map__globe', { autoAlpha: 0, duration: 0.3 });
    }
    setCountryId(c.id);
    busy.current = false;
  });

  const backToGlobe = contextSafe(() => {
    if (busy.current) return;
    setRestaurantId(null);
    setCountryId(null);
    if (prefersReducedMotion()) {
      gsap.set('.map__globe', { autoAlpha: 1 });
      globe.current.zoomOut().progress(1);
      return;
    }
    gsap.to('.map__globe', { autoAlpha: 1, duration: 0.4 });
    globe.current.zoomOut();
  });

  // Other sections (the Places stamps) can ask us to open a country.
  useEffect(() => {
    const onOpen = (e) => {
      const c = countries.find((x) => x.id === e.detail);
      if (!c) return;
      scrollTo('#map');
      setTimeout(() => openCountry(c), 1500);
    };
    window.addEventListener('ri:open-country', onOpen);
    return () => window.removeEventListener('ri:open-country', onOpen);
  }, [openCountry, scrollTo]);

  const total = countries.reduce((n, c) => n + c.restaurants.length, 0);

  return (
    <section className="map" id="map" ref={root}>
      <div className="map__head">
        <div>
          <span className="eyebrow">The map</span>
          <h2 className="map__title section-title">
            <span className="line">
              <span>Where I’ve</span>
            </span>
            <span className="line">
              <span>
                <span className="serif">eaten</span>
              </span>
            </span>
          </h2>
        </div>
        <p className="map__intro">
          {countries.length} countries, {total} restaurants and counting. Drag the globe to spin it, tap a pin to fly in,
          then tap a restaurant for the menu, prices and my rating.
        </p>
      </div>

      <div className={`map__body ${country ? 'is-country' : ''}`}>
        <div className="map__stage">
          <div className="map__globe" aria-hidden={!!country} inert={!!country}>
            <Globe ref={globe} countries={countries} onPick={openCountry} />
          </div>
          {country && (
            <div className="map__country">
              <CountryMap
                key={country.id}
                country={country}
                land={land50}
                activeId={hoverId ?? restaurantId}
                onPick={(r) => setRestaurantId(r.id)}
                onHover={setHoverId}
              />
            </div>
          )}
          <span className="map__hint" aria-hidden="true">
            {country ? 'Tap a pin for the menu' : 'Drag to spin · Tap a pin'}
          </span>
        </div>

        <div className="map__side">
          {!country ? (
            <>
              <h3 className="map__side-title">Countries</h3>
              <ul className="map__list">
                {countries.map((c) => (
                  <li key={c.id}>
                    <button
                      className="map__item"
                      onClick={() => openCountry(c)}
                      onPointerEnter={() => globe.current?.spinTo(c)}
                      onPointerLeave={() => globe.current?.resumeSpin()}
                      onFocus={() => globe.current?.spinTo(c)}
                    >
                      <span className="map__item-name">{c.name}</span>
                      <span className="map__item-meta">
                        {c.restaurants.length} {c.restaurants.length === 1 ? 'spot' : 'spots'} · {c.visited}
                      </span>
                      <span className="map__item-arrow" aria-hidden="true">
                        →
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <button className="map__back" onClick={backToGlobe}>
                ← Back to the globe
              </button>
              <h3 className="map__country-name">{country.name}</h3>
              <p className="map__country-meta">
                Visited {country.visited} · Prices in {country.currency}
              </p>
              <ul className="map__list">
                {country.restaurants.map((r) => (
                  <li key={r.id}>
                    <button
                      className={`map__item ${restaurantId === r.id ? 'is-active' : ''}`}
                      onClick={() => setRestaurantId(r.id)}
                      onPointerEnter={() => setHoverId(r.id)}
                      onPointerLeave={() => setHoverId(null)}
                    >
                      <span className="map__item-name">{r.name}</span>
                      <span className="map__item-meta">
                        {r.city} · {r.cuisine} · ★ {r.rating.toFixed(1)}
                      </span>
                      <span className="map__item-arrow" aria-hidden="true">
                        →
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        {restaurant && (
          <RestaurantCard
            key={restaurant.id}
            restaurant={restaurant}
            currency={country.currency}
            onClose={() => setRestaurantId(null)}
          />
        )}
      </div>
    </section>
  );
}
