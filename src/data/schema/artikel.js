import { guidePaths } from '../articlePaths.js'
import { SITE } from '../pages.js'

// JSON-LD of the text pages and the guide overview: the page with its breadcrumb, for guide
// articles also the Article. `crumbs`: [{ name, path }] after Home.
export default function artikelSchema({ lang, path, title, description, crumbs, published }) {
  const url = SITE + path
  const inLanguage = lang === 'en' ? 'en' : 'de-CH'
  const business = { '@id': `${SITE}/#business` }
  const items = [{ name: 'Home', path: lang === 'en' ? '/en/' : '/' }, ...crumbs]
  return [
    {
      '@context': 'https://schema.org',
      '@type': path === guidePaths[lang] ? 'CollectionPage' : 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage,
      isPartOf: { '@id': `${SITE}/#website` },
      about: business,
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: SITE + item.path })),
      },
    },
    ...(published
      ? [{ '@context': 'https://schema.org', '@type': 'Article', headline: title, description, datePublished: published, inLanguage, mainEntityOfPage: { '@id': `${url}#webpage` }, author: business, publisher: business }]
      : []),
  ]
}
