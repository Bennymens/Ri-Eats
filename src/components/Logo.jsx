/** Rima's R-fork-plane mark. Inherits colour and size from its parent's font. */
export default function Logo({ className = '', label }) {
  return label ? (
    <span className={`logo-mark ${className}`} role="img" aria-label={label} />
  ) : (
    <span className={`logo-mark ${className}`} aria-hidden="true" />
  );
}
