import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { gallery, site } from '../data/content';
import './Gallery.css';

/** Three photo columns drifting at different speeds as you scroll. */
export default function Gallery() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const speeds = [-12, 10, -22];

      gsap.utils.toArray('.gallery__col').forEach((col, i) => {
        gsap.fromTo(
          col,
          { yPercent: -speeds[i] / 2 },
          {
            yPercent: speeds[i],
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        );
      });

      gsap.from('.gallery__title', {
        scale: 0.6,
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top 80%', end: 'top 20%', scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <section className="gallery" ref={root}>
      <div className="gallery__cols" aria-hidden="true">
        {gallery.map((col, i) => (
          <div className="gallery__col" key={i}>
            {col.map((src) => (
              <div className="gallery__item" key={src}>
                <img src={src} alt="" loading="lazy" />
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="gallery__center">
        <a href="#" className="gallery__title" data-cursor="Follow" onClick={(e) => e.preventDefault()}>
          <span className="eyebrow">Follow the mess</span>
          <span className="gallery__handle">{site.instagram}</span>
        </a>
      </div>
    </section>
  );
}
