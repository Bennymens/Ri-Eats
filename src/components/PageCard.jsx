/** Photo card that links to a plate or place page. */
export default function PageCard({ href, image, title, meta, excerpt, cursor = 'View' }) {
  return (
    <article className="post" data-reveal>
      <a href={href} className="post__link" data-cursor={cursor}>
        <div className="post__media">
          <img src={image} alt="" loading="lazy" />
        </div>
        <div className="post__body">
          <div className="post__meta">
            {meta.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
          <h3 className="post__title">{title}</h3>
          <p className="post__excerpt">{excerpt}</p>
        </div>
      </a>
    </article>
  );
}
