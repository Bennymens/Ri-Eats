import { useCallback, useEffect, useImperativeHandle, useMemo, useRef } from 'react';
import { geoDistance, geoGraticule10, geoOrthographic, geoPath } from 'd3-geo';
import { gsap } from '../../lib/gsap';
import { land110, PIN_PATH, SIZE } from './geo';

const R = SIZE / 2 - 18;
const graticule = geoGraticule10();
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/**
 * A draggable, auto-spinning orthographic globe drawn as SVG. Paths are
 * updated imperatively every frame (no React re-render), which keeps
 * dragging at 60fps. Parent controls zooming through the `ref` API.
 */
export default function Globe({ countries, onPick, ref }) {
  const svgRef = useRef(null);
  const gratRef = useRef(null);
  const circleRefs = useRef([]);
  const landRefs = useRef([]);
  const pinRefs = useRef([]);
  const state = useRef({
    rot: [-12, -18, 0],
    scale: R,
    vx: 0,
    dragging: false,
    moved: 0,
    last: null,
    spin: true,
    inView: false,
    locked: false,
    resumeTimer: null,
  });

  const visited = useMemo(() => new Set(countries.map((c) => c.id)), [countries]);
  const projection = useMemo(
    () => geoOrthographic().translate([SIZE / 2, SIZE / 2]).clipAngle(90).precision(0.6),
    [],
  );
  const path = useMemo(() => geoPath(projection), [projection]);

  const draw = useCallback(() => {
    const s = state.current;
    projection.rotate(s.rot).scale(s.scale);
    circleRefs.current.forEach((c) => c?.setAttribute('r', s.scale));
    gratRef.current?.setAttribute('d', path(graticule) || '');
    land110.forEach((f, i) => landRefs.current[i]?.setAttribute('d', path(f) || ''));

    const facing = [-s.rot[0], -s.rot[1]];
    countries.forEach((c, i) => {
      const el = pinRefs.current[i];
      if (!el) return;
      const [x, y] = projection(c.center);
      const d = geoDistance(c.center, facing);
      const show = d < 1.42;
      el.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      el.style.opacity = show ? Math.min(1, (1.42 - d) * 4) : 0;
      el.style.pointerEvents = show ? 'auto' : 'none';
    });
  }, [countries, path, projection]);

  const pauseSpin = (ms = 3000) => {
    const s = state.current;
    s.spin = false;
    clearTimeout(s.resumeTimer);
    if (ms) s.resumeTimer = setTimeout(() => (s.spin = true), ms);
  };

  /** Tween the globe so `country` faces the viewer. */
  const rotateTo = (country, duration = 1.1) => {
    const s = state.current;
    s.vx = 0;
    const from = [...s.rot];
    const dl = ((((-country.center[0] - from[0]) % 360) + 540) % 360) - 180;
    const dp = clamp(-country.center[1], -75, 75) - from[1];
    const o = { t: 0 };
    return gsap.to(o, {
      t: 1,
      duration,
      ease: 'power3.inOut',
      overwrite: true,
      onUpdate: () => {
        s.rot = [from[0] + dl * o.t, from[1] + dp * o.t, 0];
        draw();
      },
    });
  };

  useImperativeHandle(ref, () => ({
    spinTo(country) {
      pauseSpin(0);
      rotateTo(country, 0.9);
    },
    resumeSpin() {
      pauseSpin(1500);
    },
    setInView(v) {
      state.current.inView = v;
    },
    /** Rotate to the country, then dive in. Resolves when done. */
    zoomInto(country) {
      const s = state.current;
      s.locked = true;
      pauseSpin(0);
      return gsap
        .timeline()
        .add(rotateTo(country, 1))
        .to(s, { scale: R * 5.5, duration: 0.85, ease: 'power3.in', onUpdate: draw }, '-=0.15');
    },
    /** Pull back out to the whole globe. */
    zoomOut() {
      const s = state.current;
      return gsap.to(s, {
        scale: R,
        duration: 1.1,
        ease: 'power3.out',
        onUpdate: draw,
        onComplete: () => {
          s.locked = false;
          pauseSpin(2500);
        },
      });
    },
  }));

  // Spin + inertia loop.
  useEffect(() => {
    const st = state.current;
    const tick = (_time, delta) => {
      const s = st;
      if (s.dragging || s.locked) return;
      if (Math.abs(s.vx) > 0.02) {
        s.rot[0] += s.vx;
        s.vx *= 0.94;
        draw();
      } else if (s.spin && s.inView) {
        s.rot[0] += 0.05 * (delta / 16.7);
        draw();
      }
    };
    draw();
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      clearTimeout(st.resumeTimer);
    };
  }, [draw]);

  // Drag to rotate (listening on window so the drag survives leaving the globe).
  useEffect(() => {
    const svg = svgRef.current;
    const s = state.current;

    const down = (e) => {
      if (s.locked || (e.pointerType === 'mouse' && e.button !== 0)) return;
      s.dragging = true;
      s.moved = 0;
      s.vx = 0;
      s.last = [e.clientX, e.clientY];
      svg.classList.add('is-dragging');
    };
    const move = (e) => {
      if (!s.dragging) return;
      const k = (0.28 * SIZE) / svg.getBoundingClientRect().width / (s.scale / R);
      const dx = e.clientX - s.last[0];
      const dy = e.clientY - s.last[1];
      s.last = [e.clientX, e.clientY];
      s.moved += Math.abs(dx) + Math.abs(dy);
      s.rot[0] += dx * k;
      s.rot[1] = clamp(s.rot[1] - dy * k, -75, 75);
      s.vx = dx * k;
      draw();
    };
    const up = () => {
      if (!s.dragging) return;
      s.dragging = false;
      svg.classList.remove('is-dragging');
      pauseSpin(3000);
    };

    svg.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    return () => {
      svg.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
    };
  }, [draw]);

  const pick = (c) => {
    if (state.current.moved > 6) return; // that was a drag, not a tap
    onPick(c);
  };

  return (
    <svg
      ref={svgRef}
      className="globe"
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      role="group"
      aria-label="Rotatable globe. Drag to spin, select a pin to open a country."
    >
      <defs>
        <radialGradient id="globe-ocean" cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#7a4426" />
          <stop offset="60%" stopColor="#4a2614" />
          <stop offset="100%" stopColor="#24120a" />
        </radialGradient>
        <radialGradient id="globe-glare" cx="34%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#fff3e2" stopOpacity="0.22" />
          <stop offset="45%" stopColor="#fff3e2" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.35" />
        </radialGradient>
      </defs>

      <circle ref={(el) => (circleRefs.current[0] = el)} cx={SIZE / 2} cy={SIZE / 2} r={R} fill="url(#globe-ocean)" />
      <path ref={gratRef} className="globe__graticule" />
      <g>
        {land110.map((f, i) => (
          <path
            key={f.id ?? i}
            ref={(el) => (landRefs.current[i] = el)}
            className={visited.has(f.id) ? 'globe__land is-visited' : 'globe__land'}
          />
        ))}
      </g>
      <circle
        ref={(el) => (circleRefs.current[1] = el)}
        cx={SIZE / 2}
        cy={SIZE / 2}
        r={R}
        fill="url(#globe-glare)"
        className="globe__glare"
      />
      <circle ref={(el) => (circleRefs.current[2] = el)} cx={SIZE / 2} cy={SIZE / 2} r={R} className="globe__rim" />

      <g>
        {countries.map((c, i) => (
          <g key={c.id} ref={(el) => (pinRefs.current[i] = el)}>
            <g
              className="map-pin map-pin--country"
              role="button"
              tabIndex={0}
              aria-label={`${c.name}: ${c.restaurants.length} restaurants. Open map.`}
              onClick={() => pick(c)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onPick(c);
                }
              }}
            >
              <circle className="map-pin__pulse" r="10" />
              <path className="map-pin__body" d={PIN_PATH} />
              <circle className="map-pin__dot" cy="-20" r="4.5" />
              <text
                className="map-pin__label"
                x={c.labelSide === 'left' ? -16 : 16}
                y="-14"
                textAnchor={c.labelSide === 'left' ? 'end' : 'start'}
              >
                {c.short ?? c.name}
              </text>
              <text
                className="map-pin__count"
                x={c.labelSide === 'left' ? -16 : 16}
                y="2"
                textAnchor={c.labelSide === 'left' ? 'end' : 'start'}
              >
                {c.restaurants.length} {c.restaurants.length === 1 ? 'restaurant' : 'restaurants'}
              </text>
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}
