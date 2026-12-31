import PageSeo from '../components/PageSeo.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import { contact } from '../data/contact.js'
import { configuratorPath, homePath } from '../data/navigation.js'
import { listPaths } from '../data/projects.js'
import { links as deTexts, shared as deShared } from '../i18n/de.js'
import { links as enTexts, shared as enShared } from '../i18n/en.js'
import '../styles/global.css'
import '../styles/links.css'

const PATHS = { de: '/links/', en: '/en/links/' }

// Target of the Instagram and TikTok profiles: one column of links, no navigation, noindex.
export default function Links({ lang }) {
  const t = lang === 'en' ? enTexts : deTexts
  const shared = lang === 'en' ? enShared : deShared
  const other = lang === 'en' ? 'de' : 'en'

  const pages = [
    { href: listPaths[lang], ...t.items.projects },
    { href: configuratorPath(lang), ...t.items.configurator },
    { href: lang === 'en' ? '/en/website-check/' : '/website-check/', ...t.items.websiteCheck },
    { href: `${homePath(lang)}#contact`, ...t.items.contact },
  ]
  const profiles = [
    { href: contact.phone.href, name: contact.phone.text },
    { href: contact.email.href, name: contact.email.text },
    { href: contact.instagram, name: 'Instagram', external: true },
    { href: contact.tiktok, name: 'TikTok', external: true },
    { href: contact.maps, name: 'Google Maps', external: true },
  ]

  return (
    <>
      <PageSeo lang={lang} paths={PATHS} title={t.title} description={t.description} noindex />

      <main id="main-content" className="links" role="main">
        <a className="links-logo" href={homePath(lang)}>
          <img src="/assets/Logo_Sin-Digital-640.webp" alt="Sin Digital" width="160" height="44" fetchpriority="high" />
        </a>
        <h1>{t.heading}</h1>
        <ul className="links-pages">
          {pages.map((item) => (
            <li key={item.href}>
              <a href={item.href}>
                <strong>{item.name}</strong>
                <span>{item.desc}</span>
              </a>
            </li>
          ))}
        </ul>
        <ul className="links-profiles">
          {profiles.map((item) => (
            <li key={item.href}>
              <a href={item.href} {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{item.name}</a>
            </li>
          ))}
          <li>
            <a href={PATHS[other]} hrefLang={other} lang={other}>{t.otherLanguage}</a>
          </li>
        </ul>
      </main>

      <SiteFooter shared={shared} lang={lang} />
    </>
  )
}
