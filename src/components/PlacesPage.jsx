import { useRef } from 'react';
import { citiesOf, countries } from '../data/world';
import { homeHref, placeHref } from '../lib/router';
import { usePageReveal } from '../lib/usePageReveal';
import PageCard from './PageCard';
import './StoriesPage.css';
import './DetailPage.css';

export default function PlacesPage() {
  const root = useRef(null);
  usePageReveal(root, 'places');

  return (
    <section className="stories-page" ref={root}>
      <div className="stories-page__head" data-reveal-head>
        <a href={homeHref()} className="pill stories-page__back">
          <span className="arrow">←</span> Back to home
        </a>
        <h1 className="section-title stories-page__title">
          Places <span className="serif">I’ve</span> been
        </h1>
        <p className="stories-page__lead">
          {countries.length} countries so far. Pick one for the restaurants, what I ordered and what I paid.
        </p>
      </div>

      <div className="page-grid">
        {countries.map((c) => (
          <PageCard
            key={c.id}
            href={placeHref(c.slug)}
            image={c.restaurants[0].image}
            title={c.name}
            meta={[c.visited, `${c.restaurants.length} restaurants`]}
            excerpt={citiesOf(c).join(', ')}
          />
        ))}
      </div>
    </section>
  );
}
