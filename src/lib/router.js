import { useEffect, useState } from 'react';

const DETAIL_PAGES = { stories: 'story', plates: 'plate', places: 'place' };

/** Parse window.location.hash into a route object. */
export function parseRoute(hash = window.location.hash) {
  const clean = hash.replace(/^#/, '');
  const match = clean.match(/^\/(stories|plates|places)(?:\/([^/]+))?\/?$/);
  if (match) {
    const [, section, slug] = match;
    return slug ? { page: DETAIL_PAGES[section], slug: decodeURIComponent(slug) } : { page: section };
  }
  return { page: 'home' };
}

export function storiesHref() {
  return '#/stories';
}

export function storyHref(slug) {
  return `#/stories/${encodeURIComponent(slug)}`;
}

export function platesHref() {
  return '#/plates';
}

export function plateHref(slug) {
  return `#/plates/${encodeURIComponent(slug)}`;
}

export function placesHref() {
  return '#/places';
}

export function placeHref(slug) {
  return `#/places/${encodeURIComponent(slug)}`;
}

export function homeHref() {
  return '#/';
}

export function navigate(hash) {
  if (window.location.hash === hash) {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    return;
  }
  window.location.hash = hash;
}

/** Reactive hook returning the current route from window.location.hash. */
export function useRoute() {
  const [route, setRoute] = useState(() => parseRoute());

  useEffect(() => {
    const onChange = () => setRoute(parseRoute());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}
