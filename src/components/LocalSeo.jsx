import { articlePaths } from '../data/articlePaths.js'
import { selfCheckHref } from '../data/navigation.js'
import useReveal, { revealClass } from '../hooks/useReveal.js'

// Short text about the service area with links to the SEO landing pages, placed near the
// end of the start page.
// Links to the SEO landing pages (absolute paths so they also work from /en/).
const LINKS = [
  { href: '/website-zuerich.html', title: 'Website Zürich erstellen lassen' },
  { href: '/guenstige-website-zuerich.html', title: 'Günstige Website Zürich' },
  { href: '/webdesign-zuerich.html', title: 'Webdesign Zürich' },
  { href: '/seo-agentur-zuerich.html', title: 'SEO Agentur Zürich' },
  { href: '/webentwicklung-zuerich.html', title: 'Webentwicklung Zürich' },
  { href: '/webdesign-zuerich.html', title: 'Digitale Agentur Zürich' },
  { href: '/website-zuerich.html', title: 'Webagentur Zürich' },
]

export default function LocalSeo({ t, lang }) {
  const [ref, visible] = useReveal()

  return (
    <section id="local-seo" className="section local2" aria-labelledby="local-seo-heading">
      <div className="container">
        <div ref={ref} className={revealClass('local2-grid reveal', visible)}>
          <h2 id="local-seo-heading" className="local2-title">{t.localSeo.title}</h2>
          <div className="local2-text">
            <p>{t.localSeo.desc1}</p>
            <p>{t.localSeo.desc2}</p>
            <ul className="local2-links" aria-label="Leistungen Zürich">
              {LINKS.map((link, i) => (
                <li key={link.title}>
                  <a href={link.href} title={link.title}>{t.localSeo.links[i]}</a>
                </li>
              ))}
              <li>
                <a href={articlePaths.unterland[lang]}>{t.localSeo.links[LINKS.length]}</a>
              </li>
            </ul>
            <a className="local2-check" href={selfCheckHref(lang)}>{t.localSeo.selfCheck}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
