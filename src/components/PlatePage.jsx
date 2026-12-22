import { useRef } from 'react';
import { featuredPlates } from '../data/content';
import { findCountry, formatPrice } from '../data/world';
import { placeHref, plateHref, platesHref } from '../lib/router';
import { usePageReveal } from '../lib/usePageReveal';
import OrderList from './OrderList';
import PageCard from './PageCard';
import './StoryPage.css';
import './DetailPage.css';

export default function PlatePage({ slug, onShowMap }) {
  const root = useRef(null);
  const plate = featuredPlates.find((p) => p.slug === slug);
  usePageReveal(root, slug);

  if (!plate) {
    return (
      <section className="story-page story-page--missing" ref={root}>
        <div className="story-page__head">
          <a href={platesHref()} className="pill">
            <span className="arrow">←</span> All plates
          </a>
          <h1 className="section-title">
            Plate <span className="serif">not</span> found
          </h1>
          <p className="story-page__lead">That dish isn’t on the menu anymore.</p>
        </div>
      </section>
    );
  }

  const country = findCountry(plate.countryId);
  const dish = plate.menu.find((item) => item.must);
  const others = plate.menu.filter((item) => item !== dish);

  return (
    <article className="story-page" ref={root}>
      <header className="story-page__head" data-reveal-head>
        <a href={platesHref()} className="pill story-page__back">
          <span className="arrow">←</span> All plates
        </a>
        <div className="post__meta story-page__meta">
          <span className="story-page__tag">{plate.country}</span>
          <span>{plate.city}</span>
          <span>{plate.visitedOn}</span>
        </div>
        <h1 className="story-page__title">{plate.title}</h1>
        <p className="story-page__lead">
          at <strong>{plate.name}</strong>, {plate.city}
        </p>
      </header>

      <div className="story-page__hero" data-reveal-hero>
        <img src={plate.image} alt={plate.title} />
      </div>

      <div className="story-page__body">
        <dl className="facts" style={{ '--facts-bg': plate.color }} data-reveal>
          <div>
            <dt>My rating</dt>
            <dd>★ {plate.rating.toFixed(1)}</dd>
          </div>
          {dish && (
            <div>
              <dt>This plate</dt>
              <dd>{formatPrice(plate.currency, dish.price)}</dd>
            </div>
          )}
          <div>
            <dt>Per person</dt>
            <dd>~{formatPrice(plate.currency, plate.spend)}</dd>
          </div>
          <div>
            <dt>Kitchen</dt>
            <dd>{plate.cuisine}</dd>
          </div>
        </dl>

        <blockquote className="story-page__quote" data-reveal>
          <p className="serif">{plate.note}</p>
        </blockquote>

        {others.length > 0 && (
          <section className="story-page__section" data-reveal>
            <h2>What else I ordered</h2>
            <OrderList items={others} currency={plate.currency} />
          </section>
        )}

        <div className="page-actions" data-reveal>
          <a href={placeHref(country.slug)} className="pill">
            More from {country.name} <span className="arrow">→</span>
          </a>
          <button className="pill pill--outline" onClick={() => onShowMap(country.id)}>
            Show on the map
          </button>
        </div>
      </div>

      <aside className="story-page__more">
        <div className="story-page__more-head">
          <h2 className="section-title">
            More <span className="serif">good</span> plates
          </h2>
        </div>
        <div className="page-grid">
          {featuredPlates
            .filter((p) => p !== plate)
            .slice(0, 3)
            .map((p) => (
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
      </aside>
    </article>
  );
}
