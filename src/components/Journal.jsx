import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { journal } from '../data/content';
import './Journal.css';

export default function Journal() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.utils.toArray('.post').forEach((post, i) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: post, start: 'top 85%' }, delay: i * 0.12 });
        tl.fromTo(
          post.querySelector('.post__media'),
          { clipPath: 'inset(15% 15% 15% 15% round 32px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 32px)', duration: 1.4, ease: 'expo.out' },
        )
          .from(post.querySelector('.post__media img'), { scale: 1.3, duration: 1.6, ease: 'expo.out' }, 0)
          .from(post.querySelectorAll('.post__body > *'), { y: 30, autoAlpha: 0, stagger: 0.08, duration: 0.9 }, 0.25);
      });
    },
    { scope: root },
  );

  return (
    <section className="journal" id="journal" ref={root}>
      <div className="journal__head">
        <div>
          <span className="eyebrow">Journal</span>
          <h2 className="section-title">
            Stories <span className="serif">from the</span> table
          </h2>
        </div>
        <a href="#" className="pill" onClick={(e) => e.preventDefault()}>
          All stories <span className="arrow">→</span>
        </a>
      </div>

      <div className="journal__grid">
        {journal.map((post) => (
          <article className="post" key={post.title}>
            <a href="#" className="post__link" onClick={(e) => e.preventDefault()} data-cursor="Read">
              <div className="post__media">
                <img src={post.image} alt="" loading="lazy" />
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
    </section>
  );
}
