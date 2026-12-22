import { useRef } from 'react';
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { useScrollTo } from '../lib/SmoothScroll';
import { nav, site } from '../data/content';
import Logo from './Logo';
import Sticker from './Sticker';
import './Footer.css';

const YEAR = new Date().getFullYear();

export default function Footer() {
  const root = useRef(null);
  const scrollTo = useScrollTo();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const split = SplitText.create('.footer__giant-line', { type: 'chars', mask: 'chars' });
      gsap.from(split.chars, {
        yPercent: 100,
        stagger: 0.04,
        ease: 'none',
        scrollTrigger: { trigger: '.footer__stage', start: 'top bottom', end: 'bottom bottom', scrub: 1 },
      });

      // Rima rises into frame as the footer arrives.
      gsap.from('.footer__rima', {
        yPercent: 45,
        rotate: 4,
        ease: 'none',
        scrollTrigger: { trigger: '.footer__stage', start: 'top bottom', end: 'bottom bottom', scrub: 1 },
      });
      gsap.from('.footer__sticker', {
        scale: 0,
        rotate: -120,
        ease: 'back.out(1.8)',
        duration: 1,
        scrollTrigger: { trigger: '.footer__stage', start: 'center bottom' },
      });

      gsap.from('.footer__col', {
        y: 40,
        autoAlpha: 0,
        stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: 'top 85%' },
      });
    },
    { scope: root },
  );

  return (
    <footer className="footer" ref={root}>
      <div className="footer__top">
        <div className="footer__col footer__lead">
          <Logo className="footer__logo" />
          <p>
            Hungry for more? <span className="serif">Say hello.</span>
          </p>
          <a href={`mailto:${site.email}`} className="footer__email">
            {site.email}
          </a>
        </div>

        <div className="footer__col">
          <h3>Explore</h3>
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h3>Follow</h3>
          <ul>
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href}>{s.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h3>Work with me</h3>
          <ul>
            <li>
              <a href={`mailto:${site.email}`}>Restaurant features</a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>Travel & hotel partners</a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>Menu tastings</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bar">
        <span>
          © {YEAR} {site.title}
        </span>
        <span>Made with pasta & GSAP</span>
        <button onClick={() => scrollTo(0)} className="footer__top-btn">
          Back to top ↑
        </button>
      </div>

      <div className="footer__stage">
        <p className="footer__giant" aria-hidden="true">
          <span className="footer__giant-line">Eat with</span>
          <span className="footer__giant-line footer__giant-line--accent">Ri.</span>
        </p>
        <div className="footer__rima">
          <img src={site.cutout} alt={`${site.fullName} enjoying a plate of spaghetti`} loading="lazy" />
        </div>
        <Sticker className="footer__sticker" text="Bon appétit • Eat with Ri" color="var(--butter)" />
      </div>
    </footer>
  );
}
