import { useState } from 'react'
import { NAME_MAX_LENGTH, PREVIEW_KINDS, previewDomain } from '../data/heroPreview.js'
import { chf, siteTypes } from '../data/pricing.js'

const CHECK_PATH = { de: '/website-check/', en: '/en/website-check/' }

// The visitor types a company name and picks an industry; a sample website with that name
// builds itself next to the headline. Nothing is sent anywhere, the name lives in state.
// Prerendered with the default name and the first industry, interactive after hydration.
export default function Hero({ t, lang, ctaHref }) {
  const h = t.hero
  const [name, setName] = useState('')
  const [kindId, setKindId] = useState(PREVIEW_KINDS[0].id)
  const kind = PREVIEW_KINDS.find((item) => item.id === kindId)
  const texts = h.kinds[kindId]
  const shown = name.trim() || h.defaultName
  const price = chf(Math.min(...siteTypes.map((type) => type.priceFrom)))
  const pageClass = ['mock-page', kind.dark && 'is-dark', kind.serif && 'is-serif'].filter(Boolean).join(' ')

  return (
    <section id="hero" className="hero2" aria-labelledby="hero-heading">
      <div className="container hero2-grid">
        <div className="hero2-text">
          <p className="hero2-eyebrow">{h.eyebrow}</p>
          <h1 id="hero-heading" className="hero2-title">
            {h.title} <span className="text-green">{h.titleAccent}</span>
          </h1>
          <p className="hero2-lead">{h.text.replace('{price}', price)}</p>

          <div className="hero2-try">
            <label className="hero2-field">
              <span>{h.nameLabel}</span>
              <input type="text" value={name} onChange={(event) => setName(event.target.value)} placeholder={h.namePlaceholder} maxLength={NAME_MAX_LENGTH} autoComplete="organization" spellCheck="false" />
            </label>
            <div className="hero2-kinds" role="group" aria-label={h.kindLabel}>
              {PREVIEW_KINDS.map((item) => (
                <button key={item.id} type="button" className={item.id === kindId ? 'hero2-kind active' : 'hero2-kind'} aria-pressed={item.id === kindId} onClick={() => setKindId(item.id)}>
                  {h.kinds[item.id].label}
                </button>
              ))}
            </div>
          </div>

          <div className="hero2-actions">
            <a href={ctaHref} className="btn-primary">{h.cta}</a>
            <a href={CHECK_PATH[lang]} className="hero2-link">{h.checkLink} →</a>
          </div>
        </div>

        <div className="hero2-preview">
          <div className="mock" style={{ '--accent': kind.accent }} role="img" aria-label={h.previewLabel.replace('{name}', shown)}>
            <div className="mock-bar" aria-hidden="true">
              <span className="mock-dots"><i></i><i></i><i></i></span>
              <span className="mock-url">{previewDomain(name.trim())}</span>
            </div>
            {/* The key restarts the build animation when the industry changes. */}
            <div key={kindId} className={pageClass} aria-hidden="true">
              <div className="mock-nav mock-b" style={{ '--i': 0 }}>
                <strong className="mock-logo">{shown}</strong>
                <span className="mock-links">
                  {texts.nav.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </span>
              </div>
              <div className="mock-hero">
                <div>
                  <span className="mock-eyebrow mock-b" style={{ '--i': 1 }}>{texts.eyebrow}</span>
                  <p className="mock-h mock-b" style={{ '--i': 2 }}>{texts.headline.replace('{name}', shown)}</p>
                  <span className="mock-btn mock-b" style={{ '--i': 3 }}>{texts.cta}</span>
                </div>
                <div className="mock-img mock-b" style={{ '--i': 4 }}></div>
              </div>
              <div className="mock-cards">
                <span className="mock-b" style={{ '--i': 5 }}></span>
                <span className="mock-b" style={{ '--i': 6 }}></span>
                <span className="mock-b" style={{ '--i': 7 }}></span>
              </div>
            </div>
          </div>
          <p className="hero2-note">{h.previewNote}</p>
        </div>
      </div>
    </section>
  )
}
