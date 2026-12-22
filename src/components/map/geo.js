import { geoCentroid, geoDistance } from 'd3-geo';
import { feature } from 'topojson-client';
import world110 from 'world-atlas/countries-110m.json';

export const SIZE = 640;

/** Low-res country shapes: light enough to redraw every frame on the globe. */
export const land110 = feature(world110, world110.objects.countries).features;

let land50Promise = null;
/** High-res shapes for the zoomed-in country view, loaded on demand. */
export const loadLand50 = () => {
  land50Promise ??= import('world-atlas/countries-50m.json').then(
    ({ default: w }) => feature(w, w.objects.countries).features,
  );
  return land50Promise;
};

/**
 * Drop far-flung territories (e.g. French Guiana for France) so the
 * country view frames the mainland the restaurants are in.
 */
export function mainland(feat, center) {
  if (!feat || feat.geometry.type !== 'MultiPolygon') return feat;
  const near = feat.geometry.coordinates.filter(
    (poly) => geoDistance(geoCentroid({ type: 'Polygon', coordinates: poly }), center) < 0.22,
  );
  return near.length ? { ...feat, geometry: { type: 'MultiPolygon', coordinates: near } } : feat;
}

/** Teardrop pin with its tip at (0, 0). */
export const PIN_PATH = 'M0 0 C-2 -7 -11 -11 -11 -20 A11 11 0 1 1 11 -20 C11 -11 2 -7 0 0Z';
