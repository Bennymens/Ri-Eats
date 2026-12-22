import { useRef } from 'react';
import { featuredPlates } from '../data/content';
import { homeHref, plateHref } from '../lib/router';
import { usePageReveal } from '../lib/usePageReveal';
import PageCard from './PageCard';
import './StoriesPage.css';
import './DetailPage.css';

export default function PlatesPage() {
  const root = useRef(null);
  usePageReveal(root, 'plates');

  return (
    <section className="stories-page" ref={root}>
      <div className="stories-page__head" data-reveal-head>
        <a href={homeHref()} className="pill stories-page__back">
          <span className="arrow">←</span> Back to home
        </a>
        <h1 className="section-title stories-page__title">
          Plates <span className="serif">worth the</span> flight
        </h1>
        <p className="stories-page__lead">The dishes I still think about, where I ate them and what they cost.</p>
      </div>

      <div className="page-grid">
        {featuredPlates.map((p) => (
          <PageCard
            key={p.slug}
            href={plateHref(p.slug)}
            image={p.image}
            title={p.title}
            meta={[p.country, `★ ${p.rating.toFixed(1)}`]}
            excerpt={`at ${p.name}, ${p.city}`}
          />
        ))}
      </div>
    </section>
  );
}
