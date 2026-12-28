import PageBreadcrumb from '../components/PageBreadcrumb.jsx'
import PageSeo from '../components/PageSeo.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import SiteHeader from '../components/SiteHeader.jsx'
import { guidePaths } from '../data/articlePaths.js'
import { articles } from '../data/articles.js'
import artikelSchema from '../data/schema/artikel.js'
import { ratgeber as deTexts, shared as deShared } from '../i18n/de.js'
import { ratgeber as enTexts, shared as enShared } from '../i18n/en.js'
import '../styles/global.css'
import '../styles/site.css'
import '../styles/ratgeber.css'

// /ratgeber/: the guide articles and the builder comparison (every text page with a teaser).
export default function Ratgeber({ lang }) {
  const t = lang === 'en' ? enTexts : deTexts
  const shared = lang === 'en' ? enShared : deShared

  return (
    <>
      <PageSeo lang={lang} paths={guidePaths} title={t.metaTitle} description={t.lead} jsonLd={artikelSchema({ lang, path: guidePaths[lang], title: t.title, description: t.lead, crumbs: [{ name: t.breadcrumb, path: guidePaths[lang] }] })} />

      <SiteHeader lang={lang} shared={shared} paths={guidePaths} />

      <main id="main-content" className="site-main" role="main">
        <section className="section art" aria-labelledby="art-heading">
          <div className="container">
            <PageBreadcrumb lang={lang} current={t.breadcrumb} />
            <header className="art-head">
              <h1 id="art-heading" className="art-title">{t.title}</h1>
              <p className="art-lead">{t.lead}</p>
            </header>
            <ul className="art-list">
              {articles.filter((article) => article[lang].teaser).map((article) => (
                <li key={article.id}>
                  <h2>
                    <a href={article.paths[lang]}>{article[lang].title}</a>
                  </h2>
                  <p>{article[lang].teaser}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <SiteFooter shared={shared} lang={lang} />
    </>
  )
}
