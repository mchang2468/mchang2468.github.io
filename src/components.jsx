import { FiArrowUpRight } from 'react-icons/fi'

export function Page({ title, intro, children, wide = false }) {
  return (
    <div className={`page${wide ? ' page--wide' : ''}`}>
      <header className="page__header" data-reveal>
        <h1 className="page__title">{title}</h1>
        {intro && <p className="page__intro">{intro}</p>}
      </header>
      {children}
    </div>
  )
}

// Square image tile for logos and photos.
// fit: 'cover' fills the tile (photos), 'contain' shows the whole image (wide logos).
export function Tile({ src, alt = '', fit = 'cover', bg, size }) {
  return (
    <div
      className={`tile tile--${fit}${size ? ` tile--${size}` : ''}`}
      style={bg ? { background: bg } : undefined}
    >
      <img src={src} alt={alt} loading="lazy" />
    </div>
  )
}

export function ExternalLink({ href, children, className = '' }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <FiArrowUpRight className="ext-icon" aria-hidden="true" />
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  )
}
