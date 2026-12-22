import { useRef } from 'react';
import { citiesOf, countries, formatPrice } from '../data/world';
import { placeHref, placesHref } from '../lib/router';
import { usePageReveal } from '../lib/usePageReveal';
import OrderList from './OrderList';
import PageCard from './PageCard';
import './StoryPage.css';
import './DetailPage.css';

export default function PlacePage({ slug, onShowMap }) {
  const root = useRef(null);
  const place = countries.find((c) => c.slug === slug);
  usePageReveal(root, slug);

  if (!place) {
    return (
      <section className="story-page story-page--missing" ref={root}>
        <div className="story-page__head">
          <a href={placesHref()} className="pill">
            <span className="arrow">←</span> All places
          </a>
          <h1 className="section-title">
            Place <span className="serif">not</span> found
          </h1>
          <p className="story-page__lead">I haven’t eaten my way through that one yet.</p>
        </div>
      </section>
    );
  }

  return (
    <article className="story-page" ref={root}>
      <header className="story-page__head" data-reveal-head>
        <a href={placesHref()} className="pill story-page__back">
          <span className="arrow">←</span> All places
        </a>
        <div className="post__meta story-page__meta">
          <span className="story-page__tag">Visited {place.visited}</span>
          <span>{place.restaurants.length} restaurants</span>
          <span>Prices in {place.currency}</span>
        </div>
        <h1 className="section-title">{place.name}</h1>
        <p className="story-page__lead">{citiesOf(place).join(', ')}</p>
        <button className="pill pill--outline" onClick={() => onShowMap(place.id)}>
          Show on the map
        </button>
      </header>

      <div className="spots">
        {place.restaurants.map((r) => (
          <section className="spot" key={r.id} data-reveal>
            <div className="spot__media">
              <img src={r.image} alt={`Food at ${r.name}`} />
            </div>
            <div className="spot__body">
              <div className="post__meta">
                <span className="story-page__tag">{r.city}</span>
                <span>{r.visitedOn}</span>
              </div>
              <h2 className="spot__name">{r.name}</h2>
              <p className="spot__facts">
                <span>★ {r.rating.toFixed(1)}</span>
                <span>{r.cuisine}</span>
                <span>~{formatPrice(place.currency, r.spend)} pp</span>
              </p>
              <p className="spot__note serif">{r.note}</p>
              <h3 className="spot__menu-title">What I ordered</h3>
              <OrderList items={r.menu} currency={place.currency} />
            </div>
          </section>
        ))}
      </div>

      <aside className="story-page__more">
        <div className="story-page__more-head">
          <h2 className="section-title">
            Where <span className="serif">to</span> next?
          </h2>
        </div>
        <div className="page-grid">
          {countries
            .filter((c) => c !== place)
            .map((c) => (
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
      </aside>
    </article>
  );
}
