import { useId } from 'react';
import './Sticker.css';

/** Circular rotating text badge with a centre glyph. */
export default function Sticker({ text, className = '', color = 'var(--butter)', textColor = 'var(--ink)' }) {
  const id = useId().replace(/:/g, '');
  const repeated = `${text} • ${text} • `;

  return (
    <div className={`sticker ${className}`} style={{ '--sticker-bg': color, '--sticker-fg': textColor }} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="sticker__ring">
        <defs>
          <path id={`circle-${id}`} d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
        </defs>
        <text>
          <textPath href={`#circle-${id}`} textLength="477">
            {repeated}
          </textPath>
        </text>
      </svg>
      <svg viewBox="0 0 100 100" className="sticker__glyph">
        <path
          d="M50 8 L58 38 L90 38 L64 57 L74 90 L50 70 L26 90 L36 57 L10 38 L42 38 Z"
          fill="currentColor"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
