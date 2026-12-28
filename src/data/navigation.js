import { TYPE_PARAM } from './pricing.js'

// Main navigation in display order. `anchor` points to a section of the start page,
// `path` to a page of its own (one URL per language). Labels come from i18n `shared.nav`.
export const mainNav = [
  { id: 'projects', path: { de: '/projekte/', en: '/en/projects/' } },
  { id: 'services', anchor: 'projects' },
  { id: 'maintenance', path: { de: '/wartung/', en: '/en/maintenance/' } },
  { id: 'configurator', path: { de: '/konfigurator/', en: '/en/configurator/' } },
  { id: 'contact', anchor: 'contact', cta: true },
]

export const configuratorPath = (lang) => mainNav.find((item) => item.id === 'configurator').path[lang]
export const maintenancePath = (lang) => mainNav.find((item) => item.id === 'maintenance').path[lang]

// Configurator with a site type preselected: "/konfigurator/?typ=firmenwebsite".
export const configuratorTypeHref = (lang, type) => `${configuratorPath(lang)}?${TYPE_PARAM[lang]}=${type.slug[lang]}`

export function homePath(lang) {
  return lang === 'en' ? '/en/' : '/'
}

// On the start page anchors stay plain ("#faq") so the smooth-scroll handler picks them up;
// every other page links back to the start page ("/#faq", "/en/#faq").
export function navHref(item, lang, isHome) {
  if (item.path) return item.path[lang]
  return isHome ? `#${item.anchor}` : `${homePath(lang)}#${item.anchor}`
}

// Opens the website check, which then measures www.sin-digital.com (WebsiteCheck.jsx reads the hash).
export const SELF_CHECK_HASH = '#nachmessen'
export const selfCheckHref = (lang) => `${lang === 'en' ? '/en/website-check/' : '/website-check/'}${SELF_CHECK_HASH}`
