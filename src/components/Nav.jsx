import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { useScrollTo } from '../lib/SmoothScroll';
import { nav, site } from '../data/content';
import Logo from './Logo';
import './Nav.css';

export default function Nav({ ready, onNavigate }) {
  const root = useRef(null);
  const menuTl = useRef(null);
  const [open, setOpen] = useState(false);
  const scrollTo = useScrollTo();

  // Entrance, hide-on-scroll and the fullscreen menu timeline.
  useGSAP(
    () => {
      const bar = root.current.querySelector('.nav__bar');

      if (ready) {
        gsap.from(bar, { yPercent: -150, duration: 1.1, ease: 'expo.out', delay: 0.5 });
      } else {
        gsap.set(bar, { yPercent: -150 });
      }

      const st = ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const hide = self.direction === 1 && self.scroll() > 240;
          gsap.to(bar, { yPercent: hide ? -150 : 0, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
          bar.classList.toggle('is-scrolled', self.scroll() > 40);
        },
      });

      menuTl.current = gsap
        .timeline({ paused: true })
        .set('.nav__menu', { visibility: 'visible' })
        .fromTo('.nav__menu', { clipPath: 'circle(0% at 100% 0%)' }, { clipPath: 'circle(150% at 100% 0%)', duration: 0.9, ease: 'power4.inOut' })
        .from('.nav__menu-link span', { yPercent: 110, duration: 0.7, stagger: 0.06, ease: 'power4.out' }, '-=0.35')
        .from('.nav__menu-foot', { autoAlpha: 0, y: 20, duration: 0.5 }, '-=0.4');

      return () => st.kill();
    },
    { scope: root, dependencies: [ready] },
  );

  useGSAP(
    () => {
      if (!menuTl.current) return;
      if (open) menuTl.current.timeScale(1).play();
      else menuTl.current.timeScale(1.6).reverse();
    },
    { dependencies: [open] },
  );

  const go = (href) => (e) => {
    e.preventDefault();
    setOpen(false);
    if (onNavigate) onNavigate(href);
    else scrollTo(href);
  };

  return (
    <header className="nav" ref={root}>
      <div className="nav__bar">
        <a href="#top" className="nav__logo" onClick={go(0)} aria-label={`${site.title}, back to top`}>
          <Logo className="nav__logo-mark" />
          <span>{site.title}</span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={go(item.href)} className="nav__link">
              <span data-text={item.label}>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a href="#newsletter" className="pill nav__cta" onClick={go('#newsletter')}>
            Get the list <span className="arrow">→</span>
          </a>
          <button
            className={`nav__burger ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className="nav__menu" id="site-menu" aria-hidden={!open} inert={!open}>
        <ul>
          {nav.map((item, i) => (
            <li key={item.href}>
              <a href={item.href} onClick={go(item.href)} className="nav__menu-link">
                <span>
                  <em className="serif">0{i + 1}</em>
                  {item.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="nav__menu-foot">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <div>
            {site.socials.map((s) => (
              <a key={s.label} href={s.href}>
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
