import PageBreadcrumb from '../components/PageBreadcrumb.jsx'
import PageSeo from '../components/PageSeo.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import SiteHeader from '../components/SiteHeader.jsx'
import { guidePaths } from '../data/articlePaths.js'
import { articleById, formatDate } from '../data/articles.js'
import { configuratorPath, homePath } from '../data/navigation.js'
import artikelSchema from '../data/schema/artikel.js'
import { ratgeber as deTexts, shared as deShared } from '../i18n/de.js'
import { ratgeber as enTexts, shared as enShared } from '../i18n/en.js'
import '../styles/global.css'
import '../styles/site.css'
import '../styles/ratgeber.css'

function Cell({ value }) {
  return typeof value === 'string' ? value : <a href={value.href}>{value.text}</a>
}

// On phones every row becomes a block with its column names (ratgeber.css). The roles keep it
// a table for screen readers, which `display` would otherwise take away.
function Table({ caption, head, rows }) {
  return (
    <table className="art-table" role="table" aria-label={caption}>
      <thead role="rowgroup">
        <tr role="row">
          {head.map((name) => (name ? <th key={name} scope="col" role="columnheader">{name}</th> : <td key="empty" role="cell"></td>))}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map((row) => (
          <tr key={row[0]} role="row">
            <th scope="row" role="rowheader">{row[0]}</th>
            {row.slice(1).map((value, i) => (
              <td key={head[i + 1]} role="cell" data-label={head[i + 1]}>
                <Cell value={value} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

// Guide articles, builder comparison and the page for the Zürcher Unterland. Contents in
// src/data/articles.js, prerendered per language, served without React.
export default function Artikel({ lang, id }) {
  const article = articleById(id)
  const { paths, guide, published } = article
  const a = article[lang]
  const t = lang === 'en' ? enTexts : deTexts
  const shared = lang === 'en' ? enShared : deShared
  const parent = guide ? { href: guidePaths[lang], label: t.breadcrumb } : undefined
  const crumbs = [...(guide ? [{ name: t.breadcrumb, path: guidePaths[lang] }] : []), { name: a.title, path: paths[lang] }]
  const description = a.lead.split('. ').slice(0, 2).join('. ').replace(/\.?$/, '.')

  return (
    <>
      <PageSeo lang={lang} paths={paths} title={a.metaTitle} description={description} jsonLd={artikelSchema({ lang, path: paths[lang], title: a.title, description, crumbs, published })} />

      <SiteHeader lang={lang} shared={shared} paths={paths} />

      <main id="main-content" className="site-main" role="main">
        <article className="section art" aria-labelledby="art-heading">
          <div className="container">
            <PageBreadcrumb lang={lang} current={a.title} parent={parent} />
            <header className="art-head">
              <h1 id="art-heading" className="art-title">{a.title}</h1>
              <p className="art-lead">{a.lead}</p>
              {published && (
                <p className="art-date">
                  <time dateTime={published}>{formatDate(published, lang)}</time>
                </p>
              )}
            </header>

            {a.blocks.map((block) => (
              <section key={block.h} className="art-block">
                <h2>{block.h}</h2>
                <div className="art-body">
                  {!block.table && block.p?.map((text) => <p key={text}>{text}</p>)}
                  {block.ul && <ul>{block.ul.map((item) => <li key={item}>{item}</li>)}</ul>}
                  {block.ol && <ol>{block.ol.map((item) => <li key={item}>{item}</li>)}</ol>}
                  {block.table && <Table {...block.table} />}
                  {block.table && block.p?.map((text) => <p key={text}>{text}</p>)}
                  {block.links && (
                    <ul className="art-links">
                      {block.links.map((link) => (
                        <li key={link.href}>
                          <a href={link.href}>{link.text}</a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}

            <section className="art-cta" aria-labelledby="art-cta-title">
              <h2 id="art-cta-title">{a.cta.title}</h2>
              <p>{a.cta.text}</p>
              <div className="art-cta-actions">
                <a className="btn-primary" href={configuratorPath(lang)}>{a.cta.button}</a>
                <a href={`${homePath(lang)}#contact`}>{t.contact}</a>
              </div>
            </section>
          </div>
        </article>
      </main>

      <SiteFooter shared={shared} lang={lang} />
    </>
  )
}
