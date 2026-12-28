import assert from 'node:assert/strict'
import test from 'node:test'
import { fromQuery, guideQuestions, suggestType, toQuery } from '../../src/data/configuration.js'
import { plans } from '../../src/data/maintenance.js'
import { DEFAULTS, estimate, features, pageTiers, priceLines, siteTypes } from '../../src/data/pricing.js'

const choose = (choice) => estimate({ ...DEFAULTS, ...choice })

test('Preisliste: Einstiegspreise und Aufschläge', () => {
  const prices = (list) => Object.fromEntries(list.map((item) => [item.id, item.onRequest ? null : item.priceFrom]))
  assert.deepEqual(siteTypes.map((type) => type.priceFrom), [990, 1290, 2490, 5900])
  assert.deepEqual(prices(pageTiers), { single: 0, upTo5: 0, upTo10: 790, upTo20: null, over20: null })
  assert.deepEqual(prices(features), { multilingual: 590, shop: null, booking: 490, cms: 490, seo: 390, branding: 490 })
})

test('Preis steigt mit der Auswahl', () => {
  assert.equal(choose({}).priceFrom, 2490)
  assert.equal(choose({ siteType: 'landingpage', pages: 'single' }).priceFrom, 990)
  assert.equal(choose({ pages: 'upTo10' }).priceFrom, 2490 + 790)
  assert.equal(choose({ features: ['multilingual'], languages: '3' }).priceFrom, 2490 + 3 * 590)
  const all = choose({ pages: 'upTo10', features: ['multilingual', 'booking', 'cms', 'seo', 'branding'], languages: '1' })
  assert.deepEqual(all, { priceFrom: 2490 + 790 + 590 + 490 + 490 + 390 + 490, weeks: { min: 8, max: 10 } })
})

test('Shop, mehr als 10 Seiten und Individuell: keine Zahl und keine Wochen', () => {
  const onRequest = { priceFrom: null, weeks: null }
  assert.deepEqual(choose({ features: ['shop', 'cms'] }), onRequest)
  assert.deepEqual(choose({ pages: 'upTo20' }), onRequest)
  assert.deepEqual(choose({ pages: 'over20' }), onRequest)
  assert.deepEqual(choose({ siteType: 'custom', features: ['booking'] }), onRequest)
  // A platform may already come with a booking: none of its lines carries a figure.
  assert.ok(priceLines({ ...DEFAULTS, siteType: 'custom', features: ['booking'] }).every((line) => line.priceFrom === null))
})

test('Wartung ändert den Projektpreis nie', () => {
  for (const plan of plans) assert.deepEqual(choose({ care: plan.id }), choose({}))
})

test('Link: die ganze Auswahl geht hin und zurück, Deutsch und Englisch', () => {
  const state = { siteType: 'business', pages: 'upTo10', features: ['multilingual', 'cms'], languages: '2', care: 'premium', timing: 'date', start: '2027-03-15' }
  for (const lang of ['de', 'en']) assert.deepEqual(fromQuery(toQuery(state, lang)), state)
  assert.deepEqual(fromQuery(toQuery(DEFAULTS, 'de')), DEFAULTS)
})

test('Link: ?typ= allein funktioniert, Unbekanntes fällt auf den Standard zurück', () => {
  assert.deepEqual(fromQuery('?typ=onepager'), { ...DEFAULTS, siteType: 'onepager', pages: 'single' })
  assert.equal(fromQuery('?type=landing-page').siteType, 'landingpage')
  assert.equal(fromQuery('?utm_source=x'), null)
  assert.equal(fromQuery('?typ=quatsch'), null)
  const odd = fromQuery('?typ=landingpage&pages=over20&features=cms,xyz,cms&languages=99&care=gold&timing=date&start=<b>')
  assert.deepEqual(odd, { siteType: 'landingpage', pages: 'single', features: ['cms'], languages: '1', care: 'none', timing: 'date', start: '' })
})

test('Geführter Einstieg: jede Antwort-Kombination führt zur vereinbarten Website-Art', () => {
  const [goals, amounts, growths] = guideQuestions.map((q) => q.options)
  for (const goal of goals)
    for (const amount of amounts)
      for (const growth of growths) {
        const expected = goal === 'tool' ? 'custom' : amount === 'several' || growth === 'yes' ? 'business' : goal === 'offer' ? 'landingpage' : 'onepager'
        assert.equal(suggestType({ goal, amount, growth }), expected)
      }
})
