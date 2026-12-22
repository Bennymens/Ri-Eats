import { useMemo, useRef } from 'react';
import { geoMercator, geoPath } from 'd3-geo';
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/gsap';
import { land110, mainland, PIN_PATH, SIZE } from './geo';

const PAD = 70;

/** Flat map of one country with a pin for each restaurant. */
export default function CountryMap({ country, land, activeId, onPick, onHover }) {
  const root = useRef(null);
  const features = land ?? land110;

  const { neighbours, shape, pins } = useMemo(() => {
    const feat = features.find((f) => f.id === country.id);
    const main = mainland(feat, country.center);
    const projection = geoMercator().fitExtent(
      [
        [PAD, PAD],
        [SIZE - PAD, SIZE - PAD],
      ],
      main,
    );
    const path = geoPath(projection);
    return {
      neighbours: features.filter((f) => f.id !== country.id).map((f) => ({ id: f.id, d: path(f) })),
      shape: path(main),
      pins: country.restaurants.map((r) => {
        const [x, y] = projection(r.coords);
        return { r, x, y };
      }),
    };
  }, [features, country]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap
        .timeline()
        .from('.cmap__neighbours', { autoAlpha: 0, duration: 0.8 })
        .from('.cmap__shape', { scale: 0.7, autoAlpha: 0, transformOrigin: '50% 50%', duration: 1, ease: 'expo.out' }, 0)
        .from('.cmap__watermark', { yPercent: 30, autoAlpha: 0, duration: 1 }, 0.1)
        .from('.cmap .map-pin', { y: -70, autoAlpha: 0, duration: 0.9, stagger: 0.12, ease: 'bounce.out' }, 0.35);
    },
    { scope: root, dependencies: [country.id] },
  );

  return (
    <svg
      ref={root}
      className="cmap"
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      role="group"
      aria-label={`Map of ${country.name} with ${country.restaurants.length} restaurant pins`}
    >
      <text className="cmap__watermark" x={SIZE / 2} y={SIZE - 24} textAnchor="middle">
        {country.name}
      </text>
      <g className="cmap__neighbours">
        {neighbours.map((n) => n.d && <path key={n.id} d={n.d} />)}
      </g>
      <path className="cmap__shape" d={shape} />

      {pins.map(({ r, x, y }) => (
        <g key={r.id} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
          <g
            className={`map-pin map-pin--restaurant ${activeId === r.id ? 'is-active' : ''}`}
            role="button"
            tabIndex={0}
            aria-label={`${r.name}, ${r.city}. Rated ${r.rating} out of 5. Open menu.`}
            onClick={() => onPick(r)}
            onPointerEnter={() => onHover?.(r.id)}
            onPointerLeave={() => onHover?.(null)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onPick(r);
              }
            }}
          >
            <circle className="map-pin__pulse" r="10" />
            <path className="map-pin__body" d={PIN_PATH} />
            <circle className="map-pin__dot" cy="-20" r="4.5" />
            <text className="map-pin__label" x="16" y="-16">
              {r.name}
            </text>
            <text className="map-pin__count" x="16" y="0">
              {r.city} · ★ {r.rating.toFixed(1)}
            </text>
          </g>
        </g>
      ))}
    </svg>
  );
}
