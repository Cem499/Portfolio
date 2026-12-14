import { chf, siteTypes } from '../data/pricing.js'
import { listPaths } from '../data/projects.js'

// Classic hero: headline, one sentence, two actions and a line of facts. The entry price
// in that line comes from the price data.
export default function Hero({ t, lang, ctaHref }) {
  const h = t.hero
  const price = chf(Math.min(...siteTypes.map((type) => type.priceFrom)))

  return (
    <section id="hero" className="hero2" aria-labelledby="hero-heading">
      <div className="container hero2-inner">
        <p className="hero2-eyebrow">{h.eyebrow}</p>
        <h1 id="hero-heading" className="hero2-title">
          {h.title} <span className="text-green">{h.titleAccent}</span>
        </h1>
        <p className="hero2-lead">{h.text}</p>
        <div className="hero2-actions">
          <a href={ctaHref} className="btn-primary">{h.cta}</a>
          <a href={listPaths[lang]} className="hero2-secondary">{h.projectsLink}</a>
        </div>
        <ul className="hero2-trust">
          {h.trust.map((item) => (
            <li key={item}>{item.replace('{price}', price)}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
