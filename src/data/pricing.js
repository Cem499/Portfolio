// Prices of the project configurator (/konfigurator/): one "ab CHF" entry price per site type
// plus "ab CHF" surcharges for scope and features, durations in weeks. All of them are lower
// bounds, the fixed price comes with the offer. Labels and descriptions live in src/i18n
// (konfigurator.*), keyed by the ids here. estimate() adds up prices and weeks.
//
// `onRequest`: no figure and no time frame, price and duration are settled in a first
// conversation. One such choice is enough to turn the whole estimate into "nach Gespräch".
//
// The desired start changes neither price nor duration: short-notice starts are settled in
// the offer. `date` reveals a date field. Care plans are monthly and live in maintenance.js,
// they are never added to the project price.

// The start page shows the same four types with the same prices (home.projects).
// `slug`: value of the query parameter that preselects the type, see TYPE_PARAM.
export const siteTypes = [
  { id: 'landingpage', slug: { de: 'landingpage', en: 'landing-page' }, priceFrom: 990, includedPages: 1, weeks: { min: 1, max: 2 } },
  { id: 'onepager', slug: { de: 'onepager', en: 'one-pager' }, priceFrom: 1290, includedPages: 1, weeks: { min: 2, max: 3 } },
  { id: 'business', slug: { de: 'firmenwebsite', en: 'business-website' }, priceFrom: 2490, includedPages: 5, weeks: { min: 3, max: 5 } },
  // The tile and the start page show the entry price, the estimate is "nach Gespräch".
  { id: 'custom', slug: { de: 'individuell', en: 'custom' }, priceFrom: 5900, onRequest: true },
]

// /konfigurator/?typ=firmenwebsite, /en/configurator/?type=business-website
export const TYPE_PARAM = { de: 'typ', en: 'type' }

// Entry price of one site type, Swiss format: entryPrice('business') -> "2'490".
export const entryPrice = (id) => chf(siteTypes.find((type) => type.id === id).priceFrom)

// Surcharge of one feature: featurePrice('seo') -> "390".
export const featurePrice = (id) => chf(features.find((feature) => feature.id === id).priceFrom)

// "Landingpage ab CHF 990, Onepager ab CHF 1'290, Firmenwebsite ab CHF 2'490 und Individuell /
// Plattform ab CHF 5'900", for texts and JSON-LD outside the configurator. `names`: i18n
// konfigurator.siteTypes of the language.
export function entryPricesText(names, { from = 'ab', and = 'und' } = {}) {
  const items = siteTypes.map((type) => `${names[type.id].name} ${from} CHF ${chf(type.priceFrom)}`)
  return `${items.slice(0, -1).join(', ')} ${and} ${items.at(-1)}`
}

// Time frame of one site type for texts outside the configurator: weeksRange('business') -> "3 bis 5".
export function weeksRange(id, to = 'bis') {
  const { min, max } = siteTypes.find((type) => type.id === id).weeks
  return `${min} ${to} ${max}`
}

// "Landingpage 1 bis 2 Wochen, Onepager 2 bis 3 Wochen, Firmenwebsite 3 bis 5 Wochen", like entryPricesText.
export function weeksText(names, { to = 'bis', unit = 'Wochen' } = {}) {
  return siteTypes.filter((type) => type.weeks).map((type) => `${names[type.id].name} ${weeksRange(type.id, to)} ${unit}`).join(', ')
}

// Scope step. Single-page types only offer `single`; `business` and `custom` offer the tiers.
// `priceFrom` and `weeks` are added to those of the site type.
export const pageTiers = [
  { id: 'single', pages: '1', priceFrom: 0, weeks: 0 },
  { id: 'upTo5', pages: '2–5', priceFrom: 0, weeks: 0 },
  { id: 'upTo10', pages: '6–10', priceFrom: 790, weeks: 1 },
  { id: 'upTo20', pages: '11–20', onRequest: true },
  { id: 'over20', pages: '20+', onRequest: true },
]

// `perLanguage`: price and weeks count once per additional language (state.languages).
// No site type with a figure includes one of these. The technical SEO basis every website
// comes with is not part of `seo`.
export const features = [
  { id: 'multilingual', priceFrom: 590, weeks: { min: 1, max: 1 }, perLanguage: true },
  { id: 'shop', onRequest: true },
  { id: 'booking', priceFrom: 490, weeks: { min: 1, max: 1 } },
  { id: 'cms', priceFrom: 490, weeks: { min: 1, max: 1 } },
  { id: 'seo', priceFrom: 390, weeks: { min: 0, max: 0 } },
  { id: 'branding', priceFrom: 490, weeks: { min: 1, max: 1 } },
]

// Choices for the number of additional languages (only shown with "multilingual").
export const LANGUAGE_COUNTS = ['1', '2', '3', '4']

// Desired start, labels in i18n (konfigurator.timings). No effect, see above.
export const timings = [{ id: 'asap' }, { id: 'soon' }, { id: 'flexible' }, { id: 'date' }]

// `care`: id of a plan in maintenance.js or "none".
// `languages` and `start` are strings because they come from form fields (valuesFromDom).
export const DEFAULTS = { siteType: 'business', pages: 'upTo5', features: [], languages: '1', care: 'none', timing: 'soon', start: '' }

export function tiersFor(siteTypeId) {
  const type = siteTypes.find((t) => t.id === siteTypeId)
  if (!type || type.includedPages === 1) return pageTiers.filter((t) => t.id === 'single')
  return pageTiers.filter((t) => t.id !== 'single')
}

// The chosen scope if the site type offers it, otherwise its first tier.
export function pagesFor(siteTypeId, pages) {
  const available = tiersFor(siteTypeId)
  return available.some((tier) => tier.id === pages) ? pages : available[0].id
}

function languageCount(value) {
  const n = Number.parseInt(value, 10)
  return Number.isFinite(n) && n > 0 ? Math.min(n, Number(LANGUAGE_COUNTS.at(-1))) : 1
}

// One line per choice that has a price: [{ id, priceFrom }] for site type, scope and features.
// priceFrom null: "nach Gespräch". The receipt shows these lines, estimate() adds them up.
export function priceLines({ siteType, pages, features: chosen = [], languages = '1' } = DEFAULTS) {
  const type = siteTypes.find((t) => t.id === siteType) || siteTypes[0]
  const tier = pageTiers.find((t) => t.id === pages) || tiersFor(type.id)[0]
  const line = (item, times = 1) => ({ id: item.id, priceFrom: type.onRequest || item.onRequest ? null : item.priceFrom * times })
  return [line(type), line(tier), ...features.filter((f) => chosen.includes(f.id)).map((f) => line(f, f.perLanguage ? languageCount(languages) : 1))]
}

// { priceFrom, weeks: {min,max} }, both null as soon as one choice is settled in a conversation.
export function estimate(state = DEFAULTS) {
  const lines = priceLines(state)
  if (lines.some((line) => line.priceFrom === null)) return { priceFrom: null, weeks: null }

  const type = siteTypes.find((t) => t.id === lines[0].id)
  const tier = pageTiers.find((t) => t.id === lines[1].id)
  const weeks = { min: type.weeks.min + tier.weeks, max: type.weeks.max + tier.weeks }
  for (const feature of features.filter((f) => state.features?.includes(f.id))) {
    const times = feature.perLanguage ? languageCount(state.languages) : 1
    weeks.min += feature.weeks.min * times
    weeks.max += feature.weeks.max * times
  }
  return { priceFrom: lines.reduce((sum, line) => sum + line.priceFrom, 0), weeks }
}

// Swiss number format: 4500 -> "4'500"
export function chf(n) {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "'")
}
