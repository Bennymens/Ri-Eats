import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { journal } from '../data/content';
import { homeHref, storyHref } from '../lib/router';
import './StoriesPage.css';

export default function StoriesPage() {
  const root = useRef(null);
  const [featured, ...rest] = journal;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from('.stories-page__head > *', {
        y: 36,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 0.9,
        ease: 'expo.out',
      });

      gsap.fromTo(
        '.stories-featured__media',
        { clipPath: 'inset(10% 10% 10% 10% round 32px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 32px)', duration: 1.3, ease: 'expo.out', delay: 0.15 },
      );

      gsap.utils.toArray('.stories-page__grid .post').forEach((post, i) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: post, start: 'top 88%' }, delay: i * 0.1 });
        tl.fromTo(
          post.querySelector('.post__media'),
          { clipPath: 'inset(12% 12% 12% 12% round 32px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 32px)', duration: 1.2, ease: 'expo.out' },
        ).from(post.querySelectorAll('.post__body > *'), { y: 24, autoAlpha: 0, stagger: 0.07, duration: 0.8 }, 0.2);
      });
    },
    { scope: root },
  );

  return (
    <section className="stories-page" ref={root}>
      <div className="stories-page__head">
        <a href={homeHref()} className="pill stories-page__back">
          <span className="arrow">←</span> Back to home
        </a>

        <h1 className="section-title stories-page__title">
          Stories <span className="serif">from the</span> table
        </h1>

        <p className="stories-page__lead">
          Dispatches from late-night grills, window seats, and the small notebooks where every bill gets written down.
        </p>
      </div>

      {featured && (
        <article className="stories-featured">
          <a href={storyHref(featured.slug)} className="stories-featured__link" data-cursor="Read">
            <div className="stories-featured__media">
              <img src={featured.image} alt={featured.title} />
            </div>
            <div className="stories-featured__body">
              <div className="post__meta">
                <span className="stories-page__tag">{featured.tag}</span>
                <span>{featured.date}</span>
                <span>{featured.read}</span>
              </div>
              <h2 className="stories-featured__title">{featured.title}</h2>
              <p className="stories-featured__excerpt">{featured.lead}</p>
              <span className="pill stories-featured__cta">
                Read story <span className="arrow">→</span>
              </span>
            </div>
          </a>
        </article>
      )}

      <div className="stories-page__grid">
        {rest.map((post) => (
          <article className="post" key={post.slug}>
            <a href={storyHref(post.slug)} className="post__link" data-cursor="Read">
              <div className="post__media">
                <img src={post.image} alt={post.title} loading="lazy" />
              </div>
              <div className="post__body">
                <div className="post__meta">
                  <span className="stories-page__tag">{post.tag}</span>
                  <span>{post.date}</span>
                  <span>{post.read}</span>
                </div>
                <h2 className="post__title">{post.title}</h2>
                <p className="post__excerpt">{post.excerpt}</p>
              </div>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
