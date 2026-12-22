import { useRef } from 'react';
import { gsap, useGSAP, isFinePointer } from '../lib/gsap';
import './Cursor.css';

/**
 * A dot + label blob that trails the pointer. Any element with
 * data-cursor="Label" grows the blob and shows the label on hover.
 */
export default function Cursor() {
  const dot = useRef(null);
  const label = useRef(null);

  useGSAP(() => {
    if (!isFinePointer()) return;
    document.documentElement.classList.add('has-cursor');

    const xTo = gsap.quickTo(dot.current, 'x', { duration: 0.45, ease: 'power3' });
    const yTo = gsap.quickTo(dot.current, 'y', { duration: 0.45, ease: 'power3' });
    let active = null;
    let shown = false;
    gsap.set(dot.current, { autoAlpha: 0 });

    const onMove = (e) => {
      if (!shown) {
        shown = true;
        gsap.set(dot.current, { x: e.clientX, y: e.clientY });
        gsap.to(dot.current, { autoAlpha: 1, duration: 0.3 });
      }
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const onOver = (e) => {
      const target = e.target.closest('[data-cursor], a, button, input');
      if (target === active) return;
      active = target;

      const text = target?.dataset?.cursor;
      if (text) {
        label.current.textContent = text;
        gsap.to(dot.current, { width: 96, height: 96, backgroundColor: 'var(--tomato)', duration: 0.45, ease: 'back.out(2)' });
        gsap.to(label.current, { autoAlpha: 1, scale: 1, duration: 0.3, delay: 0.05 });
      } else if (target) {
        gsap.to(dot.current, { width: 44, height: 44, backgroundColor: 'rgba(255,90,54,0.25)', duration: 0.35 });
        gsap.to(label.current, { autoAlpha: 0, scale: 0.6, duration: 0.2 });
      } else {
        gsap.to(dot.current, { width: 12, height: 12, backgroundColor: 'var(--tomato)', duration: 0.35 });
        gsap.to(label.current, { autoAlpha: 0, scale: 0.6, duration: 0.2 });
      }
    };

    const onLeave = () => gsap.to(dot.current, { autoAlpha: 0, duration: 0.2 });
    const onEnter = () => gsap.to(dot.current, { autoAlpha: 1, duration: 0.2 });

    window.addEventListener('pointermove', onMove);
    document.addEventListener('pointerover', onOver);
    document.documentElement.addEventListener('pointerleave', onLeave);
    document.documentElement.addEventListener('pointerenter', onEnter);

    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.documentElement.removeEventListener('pointerenter', onEnter);
    };
  });

  return (
    <div className="cursor" ref={dot} aria-hidden="true">
      <span className="cursor__label" ref={label} />
    </div>
  );
}
