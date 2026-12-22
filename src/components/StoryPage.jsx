import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { journal } from '../data/content';
import { storiesHref, storyHref } from '../lib/router';
import './StoryPage.css';

export default function StoryPage({ slug }) {
  const root = useRef(null);
  const story = journal.find((p) => p.slug === slug);
  const moreStories = journal.filter((p) => p.slug !== slug);

  useGSAP(
    () => {
      if (!story || prefersReducedMotion()) return;

      gsap.from('.story-page__head > *', {
        y: 32,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 0.85,
        ease: 'expo.out',
      });

      gsap.fromTo(
        '.story-page__hero',
        { clipPath: 'inset(10% 10% 10% 10% round 32px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 32px)', duration: 1.3, ease: 'expo.out', delay: 0.15 },
      );

      gsap.utils.toArray('.story-page__block').forEach((block) => {
        gsap.from(block, {
          y: 28,
          autoAlpha: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: block, start: 'top 88%' },
        });
      });
    },
    { scope: root, dependencies: [slug] },
  );

  if (!story) {
    return (
      <section className="story-page story-page--missing" ref={root}>
        <div className="story-page__head">
          <a href={storiesHref()} className="pill">
            <span className="arrow">←</span> All stories
          </a>
          <h1 className="section-title">
            Story <span className="serif">not</span> found
          </h1>
          <p className="story-page__lead">That table note isn’t on the menu anymore.</p>
        </div>
      </section>
    );
  }

  return (
    <article className="story-page" ref={root}>
      <header className="story-page__head">
        <a href={storiesHref()} className="pill story-page__back">
          <span className="arrow">←</span> All stories
        </a>

        <div className="post__meta story-page__meta">
          <span className="story-page__tag">{story.tag}</span>
          <span>{story.location}</span>
          <span>{story.date}</span>
          <span>{story.read}</span>
        </div>

        <h1 className="story-page__title">
          {story.titlePrefix ? (
            <>
              {story.titlePrefix}
              <span className="serif">{story.titleAccent}</span>
            </>
          ) : (
            story.title
          )}
        </h1>

        <p className="story-page__lead">{story.lead}</p>
      </header>

      <div className="story-page__hero">
        <img src={story.image} alt={story.title} />
      </div>

      <div className="story-page__body">
        {story.sections.map((section, idx) => {
          if (section.quote) {
            return (
              <blockquote className="story-page__quote story-page__block" key={idx}>
                <p className="serif">{section.quote}</p>
              </blockquote>
            );
          }

          if (section.notes) {
            return (
              <div className="story-page__notes story-page__block" key={idx}>
                <h2>{section.heading}</h2>
                <ul>
                  {section.notes.map((n) => (
                    <li key={n.label}>
                      <span className="story-page__note-label">{n.label}</span>
                      <span className="story-page__note-detail">{n.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          }

          return (
            <section className="story-page__section story-page__block" key={idx}>
              {section.heading && <h2>{section.heading}</h2>}
              {section.paragraphs?.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
            </section>
          );
        })}

        {story.secondaryImage && (
          <figure className="story-page__figure story-page__block">
            <div className="story-page__figure-media">
              <img src={story.secondaryImage} alt={story.secondaryCaption || story.title} loading="lazy" />
            </div>
            {story.secondaryCaption && <figcaption>{story.secondaryCaption}</figcaption>}
          </figure>
        )}
      </div>

      <aside className="story-page__more">
        <div className="story-page__more-head">
          <h2 className="section-title">
            More <span className="serif">from the</span> table
          </h2>
          <a href={storiesHref()} className="pill">
            All stories <span className="arrow">→</span>
          </a>
        </div>

        <div className="story-page__more-grid">
          {moreStories.map((post) => (
            <article className="post" key={post.slug}>
              <a href={storyHref(post.slug)} className="post__link" data-cursor="Read">
                <div className="post__media">
                  <img src={post.image} alt={post.title} loading="lazy" />
                </div>
                <div className="post__body">
                  <div className="post__meta">
                    <span>{post.date}</span>
                    <span>{post.read}</span>
                  </div>
                  <h3 className="post__title">{post.title}</h3>
                  <p className="post__excerpt">{post.excerpt}</p>
                </div>
              </a>
            </article>
          ))}
        </div>
      </aside>
    </article>
  );
}
