import BeforeAfterSlider, { BEFORE_AFTER_SCRIPT } from '../components/BeforeAfterSlider.jsx'
import PageBreadcrumb from '../components/PageBreadcrumb.jsx'
import PageSeo from '../components/PageSeo.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import SiteHeader from '../components/SiteHeader.jsx'
import { brancheBySlug, branchePath } from '../data/branchen.js'
import { configuratorTypeHref, maintenancePath } from '../data/navigation.js'
import { chf, siteTypes } from '../data/pricing.js'
import { plans } from '../data/maintenance.js'
import { comparePair, projectBySlug, projectImage, projectPaths, projectSections } from '../data/projects.js'
import { konfigurator, projekte, shared } from '../i18n/de.js'
import '../styles/global.css'
import '../styles/site.css'
import '../styles/before-after.css'
import '../styles/branche.css'

const lang = 'de'
const CARD_SIZES = '(min-width: 1100px) 620px, (min-width: 700px) 48vw, calc(100vw - 3rem)'
const PROOF_SIZES = '(min-width: 1000px) 620px, calc(100vw - 3rem)'

// /website-fuer-…/: industry page built around one real project. Prerendered, German only,
// served without the React bundle (the slider uses the inline script).
export default function Branche({ slug }) {
  const branche = brancheBySlug(slug)
  const project = projectBySlug(branche.project)
  const texts = projekte.items[project.slug]
  const type = siteTypes.find((item) => item.id === branche.siteType)
  const typeTexts = konfigurator.siteTypes[type.id]
  const pair = comparePair(project)
  const cover = projectImage(project.images.after)
  const sections = Object.fromEntries(projectSections(project).added.map((section) => [section.id, section]))
  const path = branchePath(slug)
  const configure = configuratorTypeHref(lang, type)
  const cheapestPlan = Math.min(...plans.map((plan) => plan.monthly))

  return (
    <>
      <PageSeo lang={lang} paths={{ de: path, en: path }} title={branche.meta.title} description={branche.meta.description} />

      <SiteHeader lang={lang} shared={shared} paths={{ de: path, en: '/en/' }} />

      <main id="main-content" className="site-main" role="main">
        <section className="section br-section" aria-labelledby="br-heading">
          <div className="container">
            <PageBreadcrumb lang={lang} current={branche.breadcrumb} />

            <header className="br-hero">
              <div>
                <span className="label">{branche.label}</span>
                <h1 id="br-heading" className="section-title">
                  <span>{branche.title1}</span>
                  <br />
                  <span className="text-green">{branche.title2}</span>
                </h1>
                <p className="br-intro">{branche.intro}</p>
                <div className="br-actions">
                  <a className="btn-primary" href={configure}>{branche.priceCta}</a>
                  <a className="br-link" href="#beispiel">{branche.proofLabel} ↓</a>
                </div>
              </div>

              <aside className="br-price" aria-label={typeTexts.name}>
                <span className="br-price-type">{typeTexts.name}</span>
                <p className="br-price-value">
                  <span>ab CHF</span> {chf(type.priceFrom)}
                </p>
                <dl className="br-price-facts">
                  <div>
                    <dt>Umfang</dt>
                    <dd>bis {type.includedPages} Seiten</dd>
                  </div>
                  <div>
                    <dt>Umsetzung</dt>
                    <dd>{type.weeks.min} bis {type.weeks.max} Wochen</dd>
                  </div>
                  <div>
                    <dt>Betreuung</dt>
                    <dd>optional ab CHF {cheapestPlan} pro Monat</dd>
                  </div>
                </dl>
                <p className="br-price-note">Einstiegspreis. Ihr Angebot erhalten Sie kostenlos und zum Fixpreis.</p>
              </aside>
            </header>

            <section className="br-block" aria-labelledby="br-needs-title">
              <header className="br-block-head">
                <h2 id="br-needs-title" className="br-h2">{branche.needsTitle}</h2>
                <p>{branche.needsIntro}</p>
              </header>
              <ol className="br-needs">
                {branche.needs.map((need, i) => {
                  const image = sections[need.section].after
                  return (
                    <li key={need.section} className="br-need">
                      <figure className="br-need-media">
                        <img src={image.src} srcSet={image.srcSet} sizes={CARD_SIZES} width="1440" height="900" alt={`${texts.name}: ${texts.sections[need.section].title}`} loading="lazy" decoding="async" />
                      </figure>
                      <span className="br-need-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                      <h3 className="br-need-title">{need.title}</h3>
                      <p className="br-need-text">{need.text}</p>
                    </li>
                  )
                })}
              </ol>
            </section>

            <section id="beispiel" className="br-block br-proof" aria-labelledby="br-proof-title">
              <div className="br-proof-text">
                <span className="label">{branche.proofLabel}</span>
                <h2 id="br-proof-title" className="br-h2">{branche.proofTitle}</h2>
                <p className="br-proof-client">
                  <strong>{texts.name}</strong>
                  <span>{texts.client}</span>
                </p>
                <p>{texts.situation}</p>
                <p className="br-proof-result">{texts.result}</p>
                <a className="br-link" href={projectPaths[lang](project.slug)}>{branche.proofLink} →</a>
              </div>
              {pair ? (
                <>
                  <BeforeAfterSlider
                    priority={false}
                    width={pair.width}
                    height={pair.height}
                    before={{ ...pair.before, sizes: PROOF_SIZES, alt: texts.beforeAlt || `${projekte.compare.before}: ${texts.name}` }}
                    after={{ ...pair.after, sizes: PROOF_SIZES, alt: texts.afterAlt || `${projekte.compare.after}: ${texts.name}` }}
                    labels={projekte.compare}
                  />
                  <script dangerouslySetInnerHTML={{ __html: BEFORE_AFTER_SCRIPT }} />
                </>
              ) : (
                <figure className="br-proof-cover">
                  <img src={cover.src} srcSet={cover.srcSet} sizes={PROOF_SIZES} width="1440" height="900" alt={`${texts.name}: ${texts.tagline}`} loading="lazy" decoding="async" />
                </figure>
              )}
            </section>

            <section className="br-cta" aria-labelledby="br-cta-title">
              <div>
                <h2 id="br-cta-title" className="br-h2">{branche.priceTitle}</h2>
                <p>{branche.priceText}</p>
              </div>
              <div className="br-actions">
                <a className="btn-primary" href={configure}>{branche.priceCta}</a>
                <a className="br-link" href="/#contact">{branche.contactCta}</a>
                <a className="br-link br-link-dim" href={maintenancePath(lang)}>Betreuung ansehen</a>
              </div>
            </section>
          </div>
        </section>
      </main>

      <SiteFooter shared={shared} lang={lang} />
    </>
  )
}
