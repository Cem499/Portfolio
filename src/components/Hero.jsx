import { plans } from '../data/maintenance.js'
import { chf, siteTypes } from '../data/pricing.js'
import { listPaths, projectBySlug, projectImage, projectPaths } from '../data/projects.js'

// The two client projects shown next to the headline, front one first.
export const HERO_SHOTS = ['street-food-compassion', 'rh-haustechnik']
export const HERO_SHOT_SIZES = '(min-width: 1000px) 46vw, calc(100vw - 3rem)'

const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key])

// Headline, two real client sites and three facts that come from the price data, so they
// can never contradict the configurator. `projekte`: project texts of the page's language.
// The front screenshot is the LCP image (preloaded in Home.jsx).
export default function Hero({ t, projekte, lang, ctaHref }) {
  const h = t.hero
  const timed = siteTypes.filter((type) => type.weeks)
  const facts = [
    { label: h.facts.price, value: `${h.facts.from} CHF ${chf(Math.min(...siteTypes.map((type) => type.priceFrom)))}` },
    { label: h.facts.time, value: fill(h.facts.weeks, { min: Math.min(...timed.map((type) => type.weeks.min)), max: Math.max(...timed.map((type) => type.weeks.max)) }) },
    { label: h.facts.care, value: fill(h.facts.careValue, { price: Math.min(...plans.map((plan) => plan.monthly)) }) },
  ]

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
            <a href={listPaths[lang]} className="hero2-link">{h.projectsLink} →</a>
          </div>
          <dl className="hero2-facts">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ul className="hero2-shots" aria-label={h.shotsLabel}>
          {HERO_SHOTS.map((slug, i) => {
            const project = projectBySlug(slug)
            const texts = projekte.items[slug]
            const image = projectImage(project.images.after)
            return (
              <li key={slug} className={i === 0 ? 'hero2-shot is-front' : 'hero2-shot is-back'}>
                <a href={projectPaths[lang](slug)} title={`${texts.name}: ${h.shotCaption}`}>
                  <img
                    src={image.src}
                    srcSet={image.srcSet}
                    sizes={HERO_SHOT_SIZES}
                    width="1440"
                    height="900"
                    alt={`${texts.name}, ${texts.client}`}
                    fetchpriority={i === 0 ? 'high' : undefined}
                    loading={i === 0 ? undefined : 'lazy'}
                    decoding="async"
                  />
                  <span className="hero2-shot-caption">
                    <strong>{texts.name}</strong>
                    <span>{texts.client}</span>
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
