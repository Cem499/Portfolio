import { plans } from '../data/maintenance.js'
import { chf, siteTypes } from '../data/pricing.js'

const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key])

// Introduces the company: what Sin Digital is and how it works, next to a profile of the
// agency. The two prices in the profile come from the price data, so they can never
// contradict the configurator.
export default function Hero({ t, ctaHref }) {
  const h = t.hero
  const prices = {
    price: chf(Math.min(...siteTypes.map((type) => type.priceFrom))),
    care: Math.min(...plans.map((plan) => plan.monthly)),
  }
  const rows = Object.entries(h.profile).map(([id, row]) => ({ id, label: row.label, value: fill(row.value, { price: prices[id] }) }))

  return (
    <section id="hero" className="hero2" aria-labelledby="hero-heading">
      <div className="container hero2-grid">
        <div className="hero2-text">
          <p className="hero2-eyebrow">{h.eyebrow}</p>
          <h1 id="hero-heading" className="hero2-title">
            {h.title} <span className="text-green">{h.titleAccent}</span>
          </h1>
          <p className="hero2-lead">{h.text}</p>
          <div className="hero2-actions">
            <a href={ctaHref} className="btn-primary">{h.cta}</a>
            <a href="#team" className="hero2-link">{h.aboutLink} ↓</a>
          </div>
        </div>

        <aside className="hero2-profile" aria-label={h.profileLabel}>
          <img className="hero2-profile-logo" src="/assets/Logo_Sin-Digital.webp" alt="Sin Digital" width="1612" height="373" decoding="async" />
          <dl className="hero2-facts">
            {rows.map((row) => (
              <div key={row.id}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  )
}
