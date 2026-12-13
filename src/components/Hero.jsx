import { chf, siteTypes } from '../data/pricing.js'
import { GOOGLE_REVIEWS_URL, HERO_REVIEW } from '../data/reviews.js'

const CHECK_PATH = { de: '/website-check/', en: '/en/website-check/' }

// One promise to the visitor, one action, and proof right next to it: a real Google review.
// The entry price in the trust line comes from the price data.
export default function Hero({ t, lang, ctaHref }) {
  const h = t.hero
  const review = t.reviews.items[HERO_REVIEW]
  const price = chf(Math.min(...siteTypes.map((type) => type.priceFrom)))

  return (
    <section id="hero" className="hero2" aria-labelledby="hero-heading">
      <div className="container hero2-grid">
        <div className="hero2-text">
          <h1 id="hero-heading" className="hero2-title">
            {h.title} <span className="text-green">{h.titleAccent}</span>
          </h1>
          <p className="hero2-lead">{h.text}</p>
          <div className="hero2-actions">
            <a href={ctaHref} className="btn-primary">{h.cta}</a>
            <a href={CHECK_PATH[lang]} className="hero2-link">{h.checkLink} →</a>
          </div>
          <ul className="hero2-trust">
            {h.trust.map((item) => (
              <li key={item}>{item.replace('{price}', price)}</li>
            ))}
          </ul>
        </div>

        <figure className="hero2-review" aria-label={h.reviewLabel}>
          <span className="hero2-stars" role="img" aria-label={h.stars}>★★★★★</span>
          <blockquote>{review.text}</blockquote>
          <figcaption>
            <strong>{review.author}</strong>
            <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">{h.reviewSource} ↗</a>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
