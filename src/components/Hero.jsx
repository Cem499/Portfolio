import { plans } from '../data/maintenance.js'
import { chf, siteTypes } from '../data/pricing.js'

// "WE CREATE FUTURE": the stacked headline with the action below it, the text and the facts
// on the right, aligned to its foot. Prices come from the price data (website entry price) and
// the care plans (cheapest monthly price).
export default function Hero({ t, ctaHref }) {
  const h = t.hero
  const values = {
    price: chf(Math.min(...siteTypes.map((type) => type.priceFrom))),
    carePrice: chf(Math.min(...plans.map((plan) => plan.monthly))),
  }
  const fill = (text) => text.replace(/\{(\w+)\}/g, (_, key) => values[key])

  return (
    <section id="hero" className="hero1" aria-labelledby="hero-heading">
      <div className="container hero1-inner">
        <p className="hero1-eyebrow">{h.eyebrow}</p>

        <div className="hero1-grid">
          <div className="hero1-main">
            <h1 id="hero-heading" className="hero1-title" lang="en">
              {h.title.map((word, i) => (
                <span key={word} className={i === 1 ? 'hero1-word text-green' : 'hero1-word'}>
                  {word}
                  {i < h.title.length - 1 ? ' ' : ''}
                </span>
              ))}
            </h1>
            <a href={ctaHref} className="btn-primary hero1-cta">{h.cta}</a>
          </div>

          <div className="hero1-side">
            <p className="hero1-text">{h.text}</p>
            <ul className="hero1-trust">
              {h.trust.map((item) => (
                <li key={item}>{fill(item)}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
