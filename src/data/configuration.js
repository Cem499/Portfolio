// What a visitor chose in the configurator, outside of React: the link that carries the whole
// selection, the copy in localStorage, and the three questions of the guided start.

import { plans } from './maintenance.js'
import { DEFAULTS, LANGUAGE_COUNTS, TYPE_PARAM, features, pagesFor, siteTypes, timings } from './pricing.js'

const STORAGE_KEY = 'sindigital-konfigurator'

export const CARE_IDS = ['none', ...plans.map((plan) => plan.id)]

// Links and stored values are outside input (edited by hand, or older than the price list):
// anything unknown falls back to the default.
function clean(raw) {
  const known = (key, ids) => (ids.includes(raw[key]) ? raw[key] : DEFAULTS[key])
  const siteType = known('siteType', siteTypes.map((type) => type.id))
  const timing = known('timing', timings.map((t) => t.id))
  return {
    siteType,
    pages: pagesFor(siteType, raw.pages),
    features: features.map((f) => f.id).filter((id) => Array.isArray(raw.features) && raw.features.includes(id)),
    languages: known('languages', LANGUAGE_COUNTS),
    care: known('care', CARE_IDS),
    timing,
    start: timing === 'date' && /^\d{4}-\d{2}-\d{2}$/.test(raw.start) ? raw.start : '',
  }
}

// "?typ=firmenwebsite&pages=upTo10&features=booking,cms&languages=1&care=basis&timing=soon"
export function toQuery(state, lang) {
  const params = new URLSearchParams({ [TYPE_PARAM[lang]]: siteTypes.find((type) => type.id === state.siteType).slug[lang] })
  params.set('pages', state.pages)
  if (state.features.length) params.set('features', state.features.join(','))
  if (state.features.includes('multilingual')) params.set('languages', state.languages)
  params.set('care', state.care)
  params.set('timing', state.timing)
  if (state.start) params.set('start', state.start)
  return `?${params.toString().replaceAll('%2C', ',')}`
}

// The selection a link carries, or null without a known site type. Either type parameter and
// either language's slug is accepted; a link with only the type gets the defaults for the rest.
export function fromQuery(search) {
  const params = new URLSearchParams(search)
  const slug = params.get(TYPE_PARAM.de) ?? params.get(TYPE_PARAM.en)
  const type = siteTypes.find((t) => Object.values(t.slug).includes(slug))
  if (!type) return null
  return clean({ ...Object.fromEntries(params), siteType: type.id, features: (params.get('features') || '').split(',') })
}

// The selection of the last visit, or null. Storage can be blocked, full or hold anything.
export function loadSelection() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return raw ? clean(raw) : null
  } catch {
    return null
  }
}

export function saveSelection(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // storage unavailable: the selection is not remembered
  }
}

// Guided start: three questions, texts in i18n (konfigurator.guide.questions).
export const guideQuestions = [
  { id: 'goal', options: ['offer', 'company', 'tool'] },
  { id: 'amount', options: ['one', 'several'] },
  { id: 'growth', options: ['no', 'yes'] },
]

export function suggestType({ goal, amount, growth }) {
  if (goal === 'tool') return 'custom'
  if (amount === 'several' || growth === 'yes') return 'business'
  return goal === 'offer' ? 'landingpage' : 'onepager'
}
