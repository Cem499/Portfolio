// End-to-end checks of the build with Playwright: interactions, keyboard, reduced
// motion, forms before and after hydration, language handling, console errors.
//
//   node tools/e2e.mjs                 all tests, exit 1 if one fails
//   node tools/e2e.mjs --only Formular  tests whose name contains the text
//
// Third-party scripts are stubbed (Turnstile, EmailJS), nothing leaves the machine.
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright-core'
import { DEFAULTS, chf, estimate, features, pageTiers, siteTypes } from '../src/data/pricing.js'
import { articlePaths, guidePaths } from '../src/data/articlePaths.js'
import { builders } from '../src/data/builders.js'
import { projects } from '../src/data/projects.js'
import { plans as carePlans } from '../src/data/maintenance.js'
import { DIST, ROOT, chromiumPath, pagesToTest, parseArgs, printTable, serveDist, stubThirdParty } from './lib.mjs'

const { flags } = parseArgs()
const { base, close } = await serveDist()
const browser = await chromium.launch({ executablePath: chromiumPath() })

const tests = []
const test = (name, fn) => tests.push({ name, fn })
const expect = (condition, detail) => {
  if (!condition) throw new Error(detail)
}

const openContexts = new Set()

// A fresh browser context. `holdBundle` keeps the React bundle back until
// `releaseBundle()` is called, to test the page before hydration.
async function open({ viewport = { width: 1440, height: 900 }, reducedMotion = 'no-preference', turnstile = {}, storage, holdBundle = false } = {}) {
  const context = await browser.newContext({ viewport, reducedMotion })
  openContexts.add(context)
  await stubThirdParty(context, turnstile)
  if (storage) await context.addInitScript((lang) => localStorage.setItem('sindigital-lang', lang), storage)
  let releaseBundle = () => {}
  if (holdBundle) {
    const gate = new Promise((resolve) => (releaseBundle = resolve))
    await context.route(/\/static\/app-/, async (route) => {
      await gate
      route.continue()
    })
  }
  const page = await context.newPage()
  const messages = []
  page.on('console', (m) => {
    if (m.type() === 'error' || m.type() === 'warning') messages.push(`[${m.type()}] ${m.text()}`)
  })
  page.on('pageerror', (e) => messages.push(`[pageerror] ${e.message}`))
  return {
    page,
    messages,
    releaseBundle,
    close: async () => {
      releaseBundle()
      openContexts.delete(context)
      await context.close()
    },
  }
}

async function goto(page, path, { hydrated = true } = {}) {
  await page.goto(base + path, { waitUntil: 'load' })
  if (hydrated) await page.waitForFunction(() => window.__VITE_REACT_SSG_CONTEXT__, null, { timeout: 15000 })
  await page.waitForTimeout(100)
}

const faqState = (page) =>
  page.evaluate(() => [...document.querySelectorAll('.faq-item')].map((f) => (f.classList.contains('active') ? 'open' : 'closed') + ':' + f.querySelector('.faq-question').getAttribute('aria-expanded')))

// ── FAQ ──────────────────────────────────────────────────────────────────────

test('FAQ: öffnet, nur eins offen, schliesst wieder', async () => {
  const s = await open()
  await goto(s.page, '/')
  await s.page.click('#faq-btn-1')
  let st = await faqState(s.page)
  expect(st[0] === 'open:true' && st.slice(1).every((x) => x === 'closed:false'), st.join(','))
  await s.page.click('#faq-btn-2')
  st = await faqState(s.page)
  expect(st[0] === 'closed:false' && st[1] === 'open:true', st.join(','))
  await s.page.click('#faq-btn-2')
  st = await faqState(s.page)
  expect(st.every((x) => x === 'closed:false'), st.join(','))
  await s.close()
})

test('FAQ: Tastatur (Enter und Leertaste)', async () => {
  const s = await open()
  await goto(s.page, '/')
  await s.page.focus('#faq-btn-1')
  await s.page.keyboard.press('Enter')
  expect((await faqState(s.page))[0] === 'open:true', 'Enter öffnet nicht')
  await s.page.focus('#faq-btn-2')
  await s.page.keyboard.press('Space')
  const st = await faqState(s.page)
  expect(st[0] === 'closed:false' && st[1] === 'open:true', st.join(','))
  await s.close()
})

// ── Navigation ───────────────────────────────────────────────────────────────

test('Smooth Scroll: Ziel minus 70px', async () => {
  const s = await open()
  await goto(s.page, '/')
  await s.page.click('.nav-link[href="#projects"]')
  await s.page.waitForTimeout(1500)
  const r = await s.page.evaluate(() => ({ y: window.scrollY, target: document.querySelector('#projects').getBoundingClientRect().top + window.scrollY - 70 }))
  expect(Math.abs(r.y - r.target) < 2, JSON.stringify(r))
  await s.close()
})

test('Skip-Link: erster Tab fokussiert ihn', async () => {
  const s = await open()
  await goto(s.page, '/')
  await s.page.keyboard.press('Tab')
  const cls = await s.page.evaluate(() => document.activeElement.className)
  expect(cls === 'skip-link', 'Fokus liegt auf: ' + cls)
  await s.close()
})

const menuState = (page) =>
  page.evaluate(() => {
    const h = document.getElementById('hamburger')
    const m = document.getElementById('mobile-menu')
    return { open: m.classList.contains('open'), hOpen: h.classList.contains('open'), expanded: h.getAttribute('aria-expanded'), hidden: m.getAttribute('aria-hidden'), inert: m.hasAttribute('inert'), overflow: document.body.style.overflow }
  })

test('Mobile-Menü: öffnen, Escape, Link schliesst und scrollt', async () => {
  const s = await open({ viewport: { width: 375, height: 800 } })
  await goto(s.page, '/')
  await s.page.click('#hamburger')
  let st = await menuState(s.page)
  expect(st.open && st.hOpen && st.expanded === 'true' && st.hidden === 'false' && !st.inert && st.overflow === 'hidden', JSON.stringify(st))
  await s.page.keyboard.press('Escape')
  st = await menuState(s.page)
  expect(!st.open && !st.hOpen && st.expanded === 'false' && st.hidden === 'true' && st.inert && st.overflow === '', JSON.stringify(st))
  await s.page.click('#hamburger')
  await s.page.click('.mobile-link[href="#contact"]')
  await s.page.waitForTimeout(1500)
  const r = await s.page.evaluate(() => ({ open: document.getElementById('mobile-menu').classList.contains('open'), y: window.scrollY, target: document.querySelector('#contact').getBoundingClientRect().top + window.scrollY - 70 }))
  expect(!r.open && Math.abs(r.y - r.target) < 2, JSON.stringify(r))
  await s.close()
})

test('Mobile-Menü: Tastatur (Enter öffnet, Tab erreicht Links, inert nach Escape)', async () => {
  const s = await open({ viewport: { width: 375, height: 800 } })
  await goto(s.page, '/')
  await s.page.focus('#hamburger')
  await s.page.keyboard.press('Enter')
  expect((await menuState(s.page)).open, 'Enter öffnet nicht')
  await s.page.keyboard.press('Tab')
  const focused = await s.page.evaluate(() => document.activeElement.className)
  expect(focused === 'mobile-link', 'Tab landet auf: ' + focused)
  await s.page.keyboard.press('Escape')
  expect(!(await menuState(s.page)).open, 'Escape schliesst nicht')
  await s.page.focus('#hamburger')
  await s.page.keyboard.press('Tab')
  const inside = await s.page.evaluate(() => !!document.activeElement.closest('#mobile-menu'))
  expect(!inside, 'Tab erreicht das geschlossene Menü')
  await s.close()
})

// ── Reviews carousel ─────────────────────────────────────────────────────────

const carousel = (page) => ({
  tx: () => page.evaluate(() => document.getElementById('reviews-list').style.transform),
  step: () =>
    page.evaluate(() => {
      const list = document.getElementById('reviews-list')
      return list.children[0].getBoundingClientRect().width + parseFloat(getComputedStyle(list).gap)
    }),
  async at(index, step) {
    const value = parseFloat((await this.tx()).replace('translateX(-', ''))
    return Math.abs(value - index * step) < 0.05
  },
})

test('Karussell: Start, Autoplay, Pause, Loop, Sperre, Resize', async () => {
  const s = await open()
  await goto(s.page, '/')
  const c = carousel(s.page)
  const step = await c.step()
  expect((await s.page.evaluate(() => document.querySelectorAll('#reviews-list .review-card').length)) === 12, 'nicht 3N Karten')
  expect(await c.at(4, step), 'Start: ' + (await c.tx()))
  await s.page.waitForTimeout(3800)
  expect(await c.at(5, step), 'Autoplay: ' + (await c.tx()))
  await s.page.hover('#reviews-carousel')
  const before = await c.tx()
  await s.page.waitForTimeout(4000)
  expect((await c.tx()) === before, 'keine Pause bei Hover')
  await s.page.click('.reviews-nav-prev')
  await s.page.waitForTimeout(600)
  await s.page.click('.reviews-nav-prev')
  await s.page.waitForTimeout(600)
  expect(await c.at(7, step), 'Loop rückwärts: ' + (await c.tx()))
  await s.page.click('.reviews-nav-next')
  await s.page.click('.reviews-nav-next')
  await s.page.waitForTimeout(700)
  expect(await c.at(4, step), 'Doppelklick-Sperre: ' + (await c.tx()))
  for (let i = 0; i < 4; i++) {
    await s.page.click('.reviews-nav-next')
    await s.page.waitForTimeout(600)
  }
  expect(await c.at(4, step), 'Loop vorwärts: ' + (await c.tx()))
  await s.page.setViewportSize({ width: 800, height: 900 })
  await s.page.waitForTimeout(400)
  expect(await c.at(4, await c.step()), 'Resize: ' + (await c.tx()))
  await s.close()
})

test('Karussell: Tastatur (Enter auf „Nächste Bewertung“)', async () => {
  const s = await open()
  await goto(s.page, '/')
  const c = carousel(s.page)
  const step = await c.step()
  await s.page.focus('.reviews-nav-next')
  await s.page.keyboard.press('Enter')
  await s.page.waitForTimeout(600)
  expect(await c.at(5, step), await c.tx())
  await s.close()
})

test('Karussell: kein Autoplay bei reduced motion', async () => {
  const s = await open({ reducedMotion: 'reduce' })
  await goto(s.page, '/')
  const c = carousel(s.page)
  const before = await c.tx()
  await s.page.waitForTimeout(4000)
  expect((await c.tx()) === before, 'Autoplay läuft trotz reduced motion')
  await s.close()
})

// ── Contact form ─────────────────────────────────────────────────────────────

const formStatus = (page) =>
  page.evaluate(() => {
    const el = document.getElementById('form-status')
    return { text: el.textContent.trim(), display: el.style.display, color: el.style.color }
  })

async function fillValid(page) {
  await page.fill('#contact-name', 'Max')
  await page.fill('#contact-email', 'max@example.ch')
  await page.fill('#contact-message', 'Eine genügend lange Nachricht')
  await page.check('#privacy-consent')
}

function mockEmailJs(page, { delayMs = 0 } = {}) {
  const sent = { payload: null }
  page.route(/api\.emailjs\.com/, async (route) => {
    sent.payload = route.request().postDataJSON()
    await new Promise((r) => setTimeout(r, delayMs))
    route.fulfill({ status: 200, body: 'OK' })
  })
  return sent
}

test('Formular: Fehlerreihenfolge (Pflichtfelder, Datenschutz, Länge, Bot)', async () => {
  const s = await open()
  await goto(s.page, '/')
  const submit = () => s.page.click('#contactForm button[type="submit"]')
  await submit()
  let st = await formStatus(s.page)
  expect(st.text === 'Bitte fülle alle Pflichtfelder aus (Name, E-Mail, Nachricht).' && st.display === 'block' && st.color === 'rgb(255, 100, 100)', JSON.stringify(st))
  await s.page.fill('#contact-name', 'Max')
  await s.page.fill('#contact-email', 'max@example.ch')
  await s.page.fill('#contact-message', 'kurz')
  await submit()
  st = await formStatus(s.page)
  expect(st.text === 'Bitte stimme der Datenschutzerklärung zu.', st.text)
  await s.page.check('#privacy-consent')
  await submit()
  st = await formStatus(s.page)
  expect(st.text === 'Die Nachricht muss mindestens 10 Zeichen lang sein.', st.text)
  await s.page.fill('#contact-message', 'Eine genügend lange Nachricht')
  await submit()
  st = await formStatus(s.page)
  expect(st.text === 'Bitte bestätige, dass du kein Bot bist.', st.text)
  await s.close()
})

test('Formular: Erfolg, Reset, EmailJS-Payload, Ausblenden nach 8 s', async () => {
  const s = await open({ turnstile: { token: 'tok' } })
  const sent = mockEmailJs(s.page, { delayMs: 400 })
  await goto(s.page, '/')
  await s.page.waitForTimeout(200)
  await fillValid(s.page)
  await s.page.click('#contactForm button[type="submit"]')
  await s.page.waitForTimeout(100)
  const sending = await s.page.evaluate(() => {
    const b = document.querySelector('#contactForm button[type="submit"]')
    return [b.disabled, b.textContent]
  })
  expect(sending[0] && sending[1] === 'Wird gesendet...', JSON.stringify(sending))
  await s.page.waitForTimeout(800)
  const r = await s.page.evaluate(() => {
    const st = document.getElementById('form-status')
    const b = document.querySelector('#contactForm button[type="submit"]')
    return { text: st.textContent, color: st.style.color, name: document.getElementById('contact-name').value, consent: document.getElementById('privacy-consent').checked, btn: [b.disabled, b.textContent], resets: window.__turnstileResets }
  })
  expect(r.text === 'Vielen Dank! Ihre Nachricht wurde erfolgreich gesendet.' && r.color === 'rgb(193, 255, 114)' && r.name === '' && !r.consent && r.resets === 1 && !r.btn[0] && r.btn[1] === 'Nachricht senden', JSON.stringify(r))
  const p = sent.payload
  expect(p && p.service_id === 'service_qlylu4x' && p.template_id === 'template_5mci63d' && p.user_id === '_U_phGxH8KcaJXxfq' && p.template_params.subject === 'Keine Angabe' && p.template_params.from_email === 'max@example.ch' && p.template_params.configuration === '', JSON.stringify(p))
  await s.page.waitForTimeout(8000)
  expect((await formStatus(s.page)).display === 'none', 'Erfolgsmeldung bleibt sichtbar')
  await s.close()
})

test('Formular vor Hydration: Eingaben bleiben erhalten', async () => {
  const s = await open({ holdBundle: true })
  await s.page.goto(base + '/')
  await fillValid(s.page)
  s.releaseBundle()
  await s.page.waitForFunction(() => window.__VITE_REACT_SSG_CONTEXT__)
  await s.page.fill('#contact-subject', 'Betreff')
  const r = await s.page.evaluate(() => [document.getElementById('contact-name').value, document.getElementById('contact-message').value, document.getElementById('privacy-consent').checked])
  expect(r[0] === 'Max' && r[1] === 'Eine genügend lange Nachricht' && r[2] === true, JSON.stringify(r))
  await s.close()
})

async function submitBeforeHydration(s, fill) {
  await s.page.goto(base + '/')
  await fill(s.page)
  await s.page.click('#contactForm button[type="submit"]')
  await s.page.waitForTimeout(150)
  const hint = await s.page.evaluate(() => document.getElementById('pending-submit-hint')?.textContent || null)
  expect(hint === 'Einen Moment bitte, das Formular wird vorbereitet …', 'Hinweis: ' + hint)
  expect(s.page.url() === base + '/', 'URL verändert: ' + s.page.url())
  s.releaseBundle()
  await s.page.waitForFunction(() => window.__VITE_REACT_SSG_CONTEXT__)
}

test('Formular vor Hydration: Absenden mit Fehler zeigt Hinweis, dann Fehlermeldung', async () => {
  const s = await open({ holdBundle: true })
  await submitBeforeHydration(s, async (page) => {
    await page.fill('#contact-name', 'Max')
    await page.fill('#contact-message', 'Lange genug Nachricht')
  })
  await s.page.waitForFunction(() => document.getElementById('form-status').style.display === 'block', null, { timeout: 5000 })
  const r = await s.page.evaluate(() => ({ status: document.getElementById('form-status').textContent, hint: !!document.getElementById('pending-submit-hint'), name: document.getElementById('contact-name').value }))
  expect(r.status === 'Bitte fülle alle Pflichtfelder aus (Name, E-Mail, Nachricht).' && !r.hint && r.name === 'Max', JSON.stringify(r))
  await s.close()
})

test('Formular vor Hydration: gültig, Token kommt, wird gesendet', async () => {
  const s = await open({ holdBundle: true, turnstile: { token: 'tok', delayMs: 1000 } })
  const sent = mockEmailJs(s.page)
  await submitBeforeHydration(s, fillValid)
  await s.page.waitForFunction(() => document.getElementById('form-status').style.display === 'block', null, { timeout: 8000 })
  const r = await s.page.evaluate(() => ({ status: document.getElementById('form-status').textContent, hint: !!document.getElementById('pending-submit-hint'), name: document.getElementById('contact-name').value }))
  expect(r.status === 'Vielen Dank! Ihre Nachricht wurde erfolgreich gesendet.' && !r.hint && r.name === '', JSON.stringify(r))
  expect(sent.payload?.template_params?.message === 'Eine genügend lange Nachricht', JSON.stringify(sent.payload))
  await s.close()
})

test('Formular vor Hydration: gültig ohne Token, nach Wartezeit Bot-Hinweis', async () => {
  const s = await open({ holdBundle: true })
  await submitBeforeHydration(s, fillValid)
  await s.page.waitForFunction(() => document.getElementById('form-status').style.display === 'block', null, { timeout: 12000 })
  const r = await s.page.evaluate(() => ({ status: document.getElementById('form-status').textContent, hint: !!document.getElementById('pending-submit-hint'), name: document.getElementById('contact-name').value }))
  expect(r.status === 'Bitte bestätige, dass du kein Bot bist.' && !r.hint && r.name === 'Max', JSON.stringify(r))
  await s.close()
})

// ── Language ─────────────────────────────────────────────────────────────────

test('Sprache: ?lang=en leitet auf /en/, ?lang=de wird entfernt, EN-Link speichert', async () => {
  const s = await open()
  await s.page.goto(base + '/?lang=en#faq')
  await s.page.waitForTimeout(300)
  expect(new URL(s.page.url()).pathname === '/en/', s.page.url())
  await s.page.goto(base + '/?lang=de&utm=x')
  expect(s.page.url() === base + '/?utm=x', s.page.url())
  await goto(s.page, '/')
  await s.page.click('#btn-en')
  await s.page.waitForLoadState('load')
  const r = await s.page.evaluate(() => [location.pathname, localStorage.getItem('sindigital-lang'), document.documentElement.lang])
  expect(r[0] === '/en/' && r[1] === 'en' && r[2] === 'en', JSON.stringify(r))
  await s.close()
})

test('Recht: Website gehört dem Kunden, keine alten Hosting-Regeln in AGB, Datenschutz und Wartung', async () => {
  const OLD = [/48 Stunden/, /48 hours/, /Nutzungsrecht/, /right of use/i, /Datenexport/, /data export/i, /CHF 50/, /Hosting-Vereinbarung/, /hosting agreement/i, /wöchentliche Backups der Website/, /weekly backups of website/i, /bleibt dauerhaft Eigentum/, /verbleibt dauerhaft Eigentum/, /permanent property/]
  const problems = []
  for (const [path, storage] of [['/agb.html', 'de'], ['/agb.html', 'en'], ['/datenschutz.html', 'de'], ['/datenschutz.html', 'en'], ['/wartung/'], ['/en/maintenance/']]) {
    const s = await open(storage ? { storage } : {})
    await goto(s.page, path, storage ? {} : { hydrated: false })
    await s.page.waitForTimeout(300)
    // innerText for what is visible, textContent so closed <details> answers count too
    const text = await s.page.evaluate(() => `${document.body.innerText}\n${document.body.textContent}`)
    for (const pattern of OLD) if (pattern.test(text)) problems.push(`${path} ${storage || ''}: ${pattern}`)
    if (path === '/agb.html') {
      const must = storage === 'en'
        ? ['As of: December 2026', 'pass to the client', 'free of charge', '10 instead of 12', 'canton of Zurich', 'billed in addition', '§ 15 Communication', '§ 22 Privacy']
        : ['Stand: Dezember 2026', 'auf den Auftraggeber über', 'kostenlos', '10 statt 12', 'Kanton Zürich', 'zusätzlich verrechnet', '§ 15 Projektkommunikation', '§ 22 Datenschutz']
      for (const phrase of must) if (!text.includes(phrase)) problems.push(`${path} ${storage}: fehlt "${phrase}"`)
      if (/\b(19|2[0-6])\. [A-ZÄÖÜ]/.test(text)) problems.push(`${path} ${storage}: Inhaltsverzeichnis zählt noch 19 bis 26`)
    }
    if (path === '/wartung/' && !text.includes('6 Monate ab Abnahme Ihrer Website')) problems.push('/wartung/: Mindestlaufzeit nicht ab Abnahme')
    if (path === '/en/maintenance/' && !text.includes('6 months from acceptance of your website')) problems.push('/en/maintenance/: minimum term not from acceptance')
    await s.close()
  }
  expect(problems.length === 0, problems.join(' | '))
})

// Hosting is not part of the project price: no "included" wording anywhere, neither in the
// sources nor in what the build ships (HTML incl. meta and JSON-LD, client bundles, sitemap).
test('Preise: Hosting und Wartung ab CHF 39, Websites weiterhin ab CHF 990 (DE und EN)', async () => {
  const problems = []
  const checks = [
    ['/', [['meta[name="description"]', 'content', ['ab CHF 990', 'ab CHF 39 / Monat']], ['.hero1-trust', 'text', ['ab CHF 990']], ['.pakete-grid', 'text', ['Ab CHF 39 /']]]],
    ['/en/', [['meta[name="description"]', 'content', ['from CHF 990', 'from CHF 39 / month']], ['.hero1-trust', 'text', ['from CHF 990']], ['.pakete-grid', 'text', ['From CHF 39 /']]]],
    ['/wartung/', [['title', 'text', ['ab CHF 39 pro Monat']]]],
    ['/en/maintenance/', [['title', 'text', ['from CHF 39 per Month']]]],
    ['/konfigurator/', [['.konfig-notes', 'text', ['ab CHF 39 pro Monat']]]],
    ['/website-zuerich.html', [['meta[name="twitter:description"]', 'content', ['ab CHF 990', 'ab CHF 39 / Monat']]]],
  ]
  for (const [path, list] of checks) {
    const s = await open()
    await goto(s.page, path, { hydrated: false })
    for (const [selector, kind, phrases] of list) {
      const value = await s.page.evaluate(([sel, k]) => {
        const el = document.querySelector(sel)
        return el ? (k === 'content' ? el.getAttribute('content') : el.textContent) : null
      }, [selector, kind])
      for (const phrase of phrases) if (!value?.includes(phrase)) problems.push(`${path} ${selector}: fehlt „${phrase}“`)
    }
    await s.close()
  }
  expect(problems.length === 0, problems.join(' | '))
})

test('Recht: nirgends „Hosting inklusive“, „Hosting included“ oder alte Wartungspreise (Quellen und Build)', async () => {
  // also the old care prices (CHF 49 / 89 / 149): hosting and care now start at CHF 39
  const FORBIDDEN = /hosting\s+(inklusive|inkl\.|included|incl\.)|(inklusive|inkl\.|including|incl\.)\s+hosting|swiss hosting|CHF\s*(49|89|149)\b/i
  const roots = [path.join(ROOT, 'src'), path.join(ROOT, 'public'), DIST, path.join(ROOT, 'index.html')]
  const hits = []
  const walk = (entry) => {
    const stat = fs.statSync(entry)
    if (stat.isDirectory()) return fs.readdirSync(entry).forEach((name) => walk(path.join(entry, name)))
    if (!/\.(html|js|jsx|mjs|json|xml|css|txt|md)$/.test(entry)) return
    const lines = fs.readFileSync(entry, 'utf8').split('\n')
    lines.forEach((line, i) => {
      const match = line.match(FORBIDDEN)
      if (match) hits.push(`${path.relative(ROOT, entry)}:${i + 1} „${match[0]}“`)
    })
  }
  roots.forEach(walk)
  expect(hits.length === 0, hits.slice(0, 10).join(' | '))
})

test('Legal: EN aus localStorage, Zurück-Link, DE-Umschaltung', async () => {
  const s = await open({ storage: 'en' })
  await goto(s.page, '/agb.html')
  await s.page.waitForTimeout(200)
  let r = await s.page.evaluate(() => ({ lang: document.documentElement.lang, back: document.querySelector('.nav-back').getAttribute('href'), title: document.querySelector('.legal-title').textContent.trim(), en: document.getElementById('btn-en').className }))
  expect(r.lang === 'en' && r.back === '/en/' && r.title === 'General Terms & Conditions' && r.en === 'lang-btn active', JSON.stringify(r))
  await s.page.click('#btn-de')
  await s.page.waitForTimeout(300)
  r = await s.page.evaluate(() => ({ lang: document.documentElement.lang, back: document.querySelector('.nav-back').getAttribute('href'), stored: localStorage.getItem('sindigital-lang') }))
  expect(r.lang === 'de-CH' && r.back === '/' && r.stored === 'de', JSON.stringify(r))
  await s.close()
})

test('Legal: Scroll-nach-oben ab 400px, Reveal', async () => {
  const s = await open()
  await goto(s.page, '/datenschutz.html')
  await s.page.evaluate(() => window.scrollTo(0, 600))
  await s.page.waitForTimeout(200)
  const shown = await s.page.evaluate(() => document.getElementById('scrollTopBtn').className)
  await s.page.evaluate(() => window.scrollTo(0, 100))
  await s.page.waitForTimeout(200)
  const hiddenAgain = await s.page.evaluate(() => document.getElementById('scrollTopBtn').className)
  expect(shown === 'scroll-top-btn visible' && hiddenAgain === 'scroll-top-btn', shown + ' / ' + hiddenAgain)
  await s.page.evaluate(() => window.scrollTo(0, 1500))
  await s.page.waitForTimeout(200)
  await s.page.click('#scrollTopBtn')
  await s.page.waitForTimeout(1200)
  expect((await s.page.evaluate(() => window.scrollY)) === 0, 'scrollt nicht nach oben')
  const revealed = await s.page.evaluate(() => document.querySelector('.legal-grid').classList.contains('visible'))
  expect(revealed, 'erste .legal-grid nicht sichtbar')
  await s.close()
})

// ── Configurator ─────────────────────────────────────────────────────────────

const konfig = (page) => ({
  // The figure of the sum, or "nach Gespräch" / "after a call".
  price: () => page.evaluate(() => (document.querySelector('.konfig-price .konfig-sr') || document.querySelector('.konfig-price')).textContent),
  summary: () =>
    page.evaluate(() => ({
      from: document.querySelector('.konfig-price .konfig-from')?.textContent,
      offer: document.querySelector('.konfig-offer').textContent,
      meta: document.querySelector('.konfig-meta').textContent.trim(),
      care: document.querySelector('.konfig-care').innerText.trim(),
      plan: [...document.querySelectorAll('.konfig-plan li')].map((li) => [...li.children].map((el) => el.textContent).join(' ')).join('|'),
    })),
  lines: () => page.evaluate(() => [...document.querySelectorAll('.konfig-receipt-lines li')].map((li) => [...li.children].map((el) => el.textContent).join('=')).join('|')),
  tilePrices: () => page.evaluate(() => [...document.querySelectorAll('.konfig-step:not([hidden]) .konfig-tile-price')].map((el) => el.textContent)),
  step: () => page.evaluate(() => [...document.querySelectorAll('.konfig-step')].findIndex((f) => !f.hidden) + 1 || (document.querySelector('.konfig-request') ? 6 : 0)),
  tile: (value) => page.click(`.konfig-step:not([hidden]) label.konfig-tile:has(input[value="${value}"])`),
  next: async () => {
    await page.click('.konfig-next')
    await page.waitForTimeout(120)
  },
})

const ENTRY_PRICES = siteTypes.map((type) => chf(type.priceFrom))

test('Konfigurator: Schritt 1 mit Einstiegspreisen und Wochen vorgerendert, noch ohne JavaScript', async () => {
  const s = await open({ holdBundle: true })
  await s.page.goto(base + '/konfigurator/')
  const k = konfig(s.page)
  expect((await k.step()) === 1, 'Schritt ' + (await k.step()))
  expect(ENTRY_PRICES.join() === "990,1'290,2'490,5'900", ENTRY_PRICES.join())
  const tiles = await k.tilePrices()
  const expected = ['ab CHF 990 · 1 – 2 Wochen', "ab CHF 1'290 · 2 – 3 Wochen", "ab CHF 2'490 · 3 – 5 Wochen", "ab CHF 5'900 · Zeitrahmen nach Gespräch"]
  expect(tiles.join('|') === expected.join('|'), tiles.join('|'))
  const defaults = estimate()
  expect((await k.price()) === chf(defaults.priceFrom), await k.price())
  const sum = await k.summary()
  expect(
    sum.from === 'ab' && sum.offer === 'Ihr Festpreis-Angebot erhalten Sie innert 24 Stunden.' && sum.meta === `Dauer ca. ${defaults.weeks.min} – ${defaults.weeks.max} Wochen`,
    JSON.stringify(sum),
  )
  const notes = await s.page.evaluate(() => [...document.querySelectorAll('.konfig-notes li')].map((li) => li.textContent))
  expect(
    notes[0] === 'Ab-Preise. Den Festpreis erhalten Sie mit dem Angebot.' && notes.some((n) => n.includes('Drittanbieter-Kosten')) && notes.some((n) => n.includes('ab CHF 39 pro Monat')),
    notes.join(' | '),
  )
  const checked = await s.page.evaluate(() => document.querySelector('input[name=siteType]:checked').value)
  expect(checked === 'business', checked)
  await s.close()
})

test('Konfigurator vor Hydration: Auswahl bleibt, „Weiter“ wird nachgeholt', async () => {
  const s = await open({ holdBundle: true })
  await s.page.goto(base + '/konfigurator/')
  const k = konfig(s.page)
  await k.tile('landingpage')
  await s.page.click('.konfig-next')
  await s.page.waitForTimeout(150)
  expect(await s.page.evaluate(() => !!document.getElementById('pending-submit-hint')), 'kein Hinweis')
  s.releaseBundle()
  await s.page.waitForFunction(() => window.__VITE_REACT_SSG_CONTEXT__)
  await s.page.waitForFunction(() => !document.getElementById('pending-submit-hint'))
  await s.page.waitForTimeout(120)
  expect((await k.step()) === 2, 'Schritt ' + (await k.step()))
  expect((await k.price()) === '990', await k.price())
  const tiers = await s.page.evaluate(() => [...document.querySelectorAll('input[name=pages]')].map((i) => i.value).join())
  expect(tiers === 'single', tiers)
  await s.close()
})

test('Konfigurator: Preis und Wochen rechnen mit, Wartung getrennt, Quittung stimmt', async () => {
  const s = await open()
  await goto(s.page, '/konfigurator/')
  const k = konfig(s.page)
  await k.next()
  let tiles = await k.tilePrices()
  expect(tiles.join('|') === 'inbegriffen|ab CHF 790 · +1 Woche|nach Gespräch|nach Gespräch', tiles.join('|'))
  await k.tile('upTo10')
  await k.next()
  tiles = await k.tilePrices()
  expect(tiles.join('|') === 'ab CHF 590 · +1 Woche, pro Sprache|nach Gespräch|ab CHF 490 · +1 Woche|ab CHF 490 · +1 Woche|ab CHF 390|ab CHF 490 · +1 Woche', tiles.join('|'))
  await k.tile('multilingual')
  await k.tile('seo')
  await s.page.selectOption('#konfig-languages', '2')
  await s.page.waitForTimeout(100)
  const expected = estimate({ ...DEFAULTS, pages: 'upTo10', features: ['multilingual', 'seo'], languages: '2' })
  expect(expected.priceFrom === 2490 + 790 + 2 * 590 + 390 && (await k.price()) === chf(expected.priceFrom), await k.price())
  let sum = await k.summary()
  expect(sum.meta === `Dauer ca. ${expected.weeks.min} – ${expected.weeks.max} Wochen` && sum.plan === `Start Woche 1|Entwurf|Abnahme|online Woche ${expected.weeks.min} – ${expected.weeks.max}`, JSON.stringify(sum))
  expect((await k.lines()) === "Firmenwebsite=CHF 2'490|6 bis 10 Seiten=CHF 790|Mehrsprachig (2 zusätzliche Sprachen)=CHF 1'180|SEO-Start=CHF 390", await k.lines())

  await k.next()
  tiles = await k.tilePrices()
  expect(tiles.join('|') === carePlans.map((p) => `CHF ${p.monthly} pro Monat`).join('|'), tiles.join('|'))
  const none = await s.page.evaluate(() => document.querySelector('input[name=care]:checked').value)
  expect(none === 'none', none)
  await k.tile(carePlans[1].id)
  await s.page.waitForTimeout(100)
  sum = await k.summary()
  expect(sum.care.includes('Business') && sum.care.includes(`CHF ${carePlans[1].monthly} pro Monat`) && (await k.price()) === chf(expected.priceFrom), `Wartung verändert den Projektpreis: ${JSON.stringify(sum)}`)

  await k.next()
  expect((await k.tilePrices()).length === 0, 'Wunschtermin mit Preis- oder Wochenangabe')
  expect(!(await s.page.$('#konfig-start')), 'Datumsfeld schon vor „Individueller Termin“ sichtbar')
  await k.tile('date')
  await s.page.fill('#konfig-start', '2027-03-15')
  await s.page.waitForTimeout(100)
  expect((await k.price()) === chf(expected.priceFrom) && (await s.page.evaluate(() => document.querySelector('.konfig-timing').textContent)) === 'Wunschtermin: 15. März 2027', 'Wunschtermin')
  await k.next()
  expect((await k.step()) === 6, 'Schritt ' + (await k.step()))
  const page = await s.page.evaluate(() => document.body.textContent)
  expect(!/express|zuschlag|surcharge|richtpreis/i.test(page), 'Express, Zuschlag oder Richtpreis noch sichtbar')
  await s.close()
})

test('Konfigurator: Shop, mehr als 10 Seiten und Individuell zeigen „nach Gespräch“ statt Zahl, ohne Zeitplan', async () => {
  const s = await open()
  const k = konfig(s.page)
  for (const query of ['?typ=firmenwebsite&features=shop,cms', '?typ=firmenwebsite&pages=upTo20', '?typ=firmenwebsite&pages=over20', '?typ=individuell&features=booking']) {
    await goto(s.page, '/konfigurator/' + query)
    const sum = await k.summary()
    expect((await k.price()) === 'nach Gespräch' && sum.plan === '' && sum.meta === 'Zeitrahmen nach Gespräch' && sum.offer.includes('Erstgespräch'), `${query} ${await k.price()} ${JSON.stringify(sum)}`)
  }
  // The platform may come with a booking already: no figure on any of its lines.
  expect(!/CHF/.test(await k.lines()), await k.lines())
  await s.close()
})

test('Konfigurator: geführter Einstieg wählt die Website-Art vor (Tastatur, fehlende Antwort, Abbrechen)', async () => {
  const s = await open()
  await goto(s.page, '/konfigurator/')
  const k = konfig(s.page)
  const type = () => s.page.evaluate(() => document.querySelector('input[name=siteType]:checked').value)
  await s.page.focus('.konfig-step:not([hidden]) .konfig-hint .konfig-link')
  await s.page.keyboard.press('Enter')
  await s.page.waitForTimeout(150)
  const focused = await s.page.evaluate(() => document.activeElement.className)
  expect(focused.includes('konfig-guide'), 'Fokus: ' + focused)
  await k.next()
  const missing = await s.page.evaluate(() => ({ error: document.querySelector('.konfig-error').textContent, focus: document.activeElement.name }))
  expect(missing.error === 'Bitte beantworten Sie alle drei Fragen.' && missing.focus === 'guide-goal', JSON.stringify(missing))
  await k.tile('offer')
  await k.tile('one')
  await k.tile('no')
  await k.next()
  const hint = await s.page.evaluate(() => document.querySelector('.konfig-step:not([hidden]) .konfig-hint').textContent)
  expect((await k.step()) === 1 && (await type()) === 'landingpage' && hint.startsWith('Unser Vorschlag: Landingpage.'), `${await type()} ${hint}`)
  await k.tile('onepager')
  await s.page.click('.konfig-step:not([hidden]) .konfig-hint .konfig-link')
  await s.page.click('.konfig-back')
  await s.page.waitForTimeout(150)
  expect((await k.step()) === 1 && (await type()) === 'onepager', 'Abbrechen ändert die Auswahl: ' + (await type()))
  await s.close()
})

test('Konfigurator: Auswahl steht in der Adresse, wird gemerkt, ein Link hat Vorrang', async () => {
  const s = await open()
  const k = konfig(s.page)
  const type = () => s.page.evaluate(() => document.querySelector('input[name=siteType]:checked').value)
  await goto(s.page, '/konfigurator/')
  expect((await s.page.evaluate(() => localStorage.getItem('sindigital-konfigurator'))) === null, 'ohne Auswahl schon gespeichert')
  await k.tile('onepager')
  await k.next()
  await k.next()
  await k.tile('cms')
  await s.page.waitForTimeout(100)
  const search = await s.page.evaluate(() => location.search)
  expect(search === '?typ=onepager&pages=single&features=cms&care=none&timing=soon', search)
  const price = chf(estimate({ siteType: 'onepager', pages: 'single', features: ['cms'] }).priceFrom)
  await goto(s.page, '/konfigurator/')
  expect((await type()) === 'onepager' && (await k.price()) === price, `nicht geladen: ${await type()} ${await k.price()}`)
  await goto(s.page, '/en/configurator/')
  expect((await type()) === 'onepager' && (await k.price()) === price, 'nicht geladen (EN)')
  await goto(s.page, '/konfigurator/?typ=landingpage')
  expect((await type()) === 'landingpage' && (await k.price()) === '990', `Link ohne Vorrang: ${await type()} ${await k.price()}`)
  await s.page.evaluate(() => localStorage.setItem('sindigital-konfigurator', '{kaputt'))
  await goto(s.page, '/konfigurator/')
  expect((await type()) === 'business' && s.messages.length === 0, 'kaputter Speicher: ' + s.messages.join())
  await s.close()

  // Storage refuses to read and write: the configurator still works.
  const blocked = await open()
  await blocked.page.addInitScript(() => {
    Storage.prototype.getItem = Storage.prototype.setItem = () => { throw new Error('blocked') }
  })
  await goto(blocked.page, '/konfigurator/')
  await konfig(blocked.page).tile('landingpage')
  expect((await konfig(blocked.page).price()) === '990' && blocked.messages.length === 0, blocked.messages.join())
  await blocked.close()
})

// "Block all cookies": every access to window.localStorage throws, also the one of the EmailJS
// library while it loads. The page must hydrate, and the form must still send.
test('Gesperrter Speicher: Startseite, Konfigurator und Rechtsseiten laufen, das Formular sendet', async () => {
  const problems = []
  for (const path of ['/', '/en/', '/konfigurator/', '/agb.html']) {
    const s = await open({ turnstile: { token: 'tok' } })
    const sent = mockEmailJs(s.page)
    await s.page.addInitScript(() =>
      Object.defineProperty(window, 'localStorage', {
        configurable: true,
        get() {
          throw new DOMException('Access is denied for this document.', 'SecurityError')
        },
      }),
    )
    await goto(s.page, path)
    if (await s.page.evaluate(() => /Unexpected Application Error/.test(document.body.textContent))) problems.push(`${path}: Seite abgestürzt`)
    else if (path !== '/agb.html') {
      if (path === '/konfigurator/') {
        await konfig(s.page).tile('landingpage')
        for (let i = 0; i < 5; i++) await konfig(s.page).next()
      }
      await s.page.waitForTimeout(300)
      await fillValid(s.page)
      await s.page.click('#contactForm button[type="submit"]')
      await s.page.waitForTimeout(500)
      const thanks = await s.page.evaluate(() => (document.querySelector('.konfig-sent') || document.getElementById('form-status')).textContent)
      if (!thanks.includes('Vielen Dank') || sent.payload?.template_params?.name !== 'Max') problems.push(`${path}: nicht gesendet, „${thanks}“`)
    }
    if (s.messages.length) problems.push(`${path}: ${s.messages.join()}`)
    await s.close()
  }
  expect(problems.length === 0, problems.join(' | '))
})

test('Konfigurator: „Link kopieren“ und „Als PDF speichern“ (Druckansicht zeigt nur die Quittung)', async () => {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 800 }]) {
    const s = await open({ viewport })
    await s.page.addInitScript(() => {
      window.print = () => (window.__printed = true)
      Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (text) => { if (window.__denied) throw new Error('denied'); window.__copied = text } } })
    })
    await goto(s.page, '/konfigurator/?typ=firmenwebsite&features=cms&care=basis')
    for (let i = 0; i < 5; i++) await konfig(s.page).next()
    const [copy, print] = await s.page.$$('.konfig-actions button')
    await copy.click()
    await s.page.waitForTimeout(100)
    let r = await s.page.evaluate(() => ({ link: window.__copied, message: document.querySelector('.konfig-copy').textContent }))
    expect(r.link === `${base}/konfigurator/?typ=firmenwebsite&pages=upTo5&features=cms&care=basis&timing=soon` && r.message === 'Link kopiert', JSON.stringify(r))
    await s.page.evaluate(() => (window.__denied = true))
    await copy.click()
    await s.page.waitForTimeout(100)
    r = await s.page.evaluate(() => document.querySelector('.konfig-copy-link')?.value)
    expect(r?.includes('typ=firmenwebsite'), 'Link nach Fehler nicht sichtbar: ' + r)
    await print.click()
    expect(await s.page.evaluate(() => window.__printed), 'window.print nicht aufgerufen')
    await s.page.emulateMedia({ media: 'print' })
    const text = await s.page.evaluate(() => document.body.innerText)
    expect(text.includes("CHF 2'490") && text.includes("2'980") && text.includes('CHF 39 pro Monat') && text.includes('Woche 1'), text)
    expect(!/Impressum|Link kopieren|WAS KOSTET|E-Mail|Schritt/.test(text), 'Druckansicht zeigt mehr als die Quittung: ' + text)
    await s.close()
  }
})

test('Konfigurator: „Kostenloses Angebot anfordern“ schickt alle Auswahlen mit', async () => {
  const s = await open({ turnstile: { token: 'tok' } })
  const sent = mockEmailJs(s.page)
  await goto(s.page, '/konfigurator/')
  const k = konfig(s.page)
  await k.tile('custom')
  await k.next()
  await k.tile('over20')
  await k.next()
  await k.tile('cms')
  await k.next()
  await k.tile('premium')
  await k.next()
  await k.next()
  await s.page.waitForTimeout(300)
  const button = await s.page.evaluate(() => document.querySelector('#contactForm button[type="submit"]').textContent)
  expect(button === 'Kostenloses Angebot anfordern', button)
  await fillValid(s.page)
  await s.page.click('#contactForm button[type="submit"]')
  await s.page.waitForSelector('.konfig-sent')
  await s.page.waitForTimeout(100)
  const after = await s.page.evaluate(() => ({ text: document.querySelector('.konfig-sent').innerText, steps: [...document.querySelectorAll('.konfig-sent li strong')].map((el) => el.textContent).join('|'), form: !!document.getElementById('contactForm'), focus: document.activeElement.className }))
  expect(
    after.text.includes('Vielen Dank') && after.text.includes('So geht es weiter') && after.steps === 'Antwort innert 24 Stunden|Erstgespräch|Angebot zum Festpreis|Start' && !after.form && after.focus.includes('konfig-sent'),
    JSON.stringify(after),
  )
  const p = sent.payload?.template_params
  const lines = [
    'Seitentyp: Individuell / Plattform',
    'Umfang: Mehr als 20 Seiten',
    'Funktionen: Redaktionssystem (CMS)',
    'Wartung: Premium, CHF 129 pro Monat',
    'Wunschtermin: In den nächsten 1 bis 3 Monaten',
    'Projektpreis: nach Gespräch',
    'Zeitrahmen: Zeitrahmen nach Gespräch',
    'Nächster Schritt: Innert 24 Stunden melden wir uns für ein Erstgespräch. Den Festpreis erhalten Sie nach dem Gespräch.',
  ]
  expect(p && p.configuration === lines.join('\n') && p.message === 'Eine genügend lange Nachricht', JSON.stringify(p))
  await s.close()
})

// Every amount on the page comes from the price list: entry prices, surcharges, care plans and
// the sums estimate() yields. Nothing else may show up next to "CHF".
test('Konfigurator: nur CHF-Beträge aus den Datendateien (DE und EN, alle Schritte)', async () => {
  const problems = []
  for (const url of ['/konfigurator/', '/en/configurator/']) {
    const s = await open()
    await goto(s.page, url)
    const k = konfig(s.page)
    const allowed = new Set([...siteTypes, ...pageTiers, ...features].filter((item) => item.priceFrom).map((item) => chf(item.priceFrom)))
    for (const plan of carePlans) allowed.add(chf(plan.monthly))
    const check = async (choice) => {
      const { priceFrom } = estimate({ ...DEFAULTS, ...choice })
      const sums = new Set([...allowed, chf(4 * 590), ...(priceFrom === null ? [] : [chf(priceFrom)])])
      const text = await s.page.evaluate(() => {
        const body = document.body.cloneNode(true)
        body.querySelectorAll('.konfig-num > [aria-hidden]').forEach((el) => el.remove())
        // text nodes apart from each other, otherwise "CHF 990" and "1 – 2 Wochen" run together
        const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT)
        const texts = []
        while (walker.nextNode()) texts.push(walker.currentNode.data)
        return [document.title, ...[...document.querySelectorAll('meta[content]')].map((m) => m.content), ...texts].join('\n')
      })
      for (const m of text.matchAll(/CHF\s*(\d[\d'’]*)/g)) if (!sums.has(m[1].replace('’', "'"))) problems.push(`${url}: CHF ${m[1]}`)
      if (/[{}]/.test(await s.page.evaluate(() => document.querySelector('.konfig').textContent))) problems.push(`${url}: Platzhalter sichtbar`)
    }
    for (const type of siteTypes) {
      await k.tile(type.id)
      await check({ siteType: type.id, pages: type.includedPages === 1 ? 'single' : 'upTo5' })
    }
    await k.tile('business')
    await k.next()
    for (const pages of ['upTo5', 'upTo20', 'over20', 'upTo10']) {
      await k.tile(pages)
      await check({ pages })
    }
    await k.next()
    const chosen = features.filter((f) => !f.onRequest).map((f) => f.id)
    for (const id of chosen) await k.tile(id)
    await s.page.selectOption('#konfig-languages', '4')
    await check({ pages: 'upTo10', features: chosen, languages: '4' })
    if (url.startsWith('/en/')) {
      const sum = await k.summary()
      if (sum.from !== 'from' || sum.offer !== 'You get your fixed-price offer within 24 hours.' || !sum.plan.startsWith('Start week 1|Draft|Acceptance|online')) problems.push(`EN: ${JSON.stringify(sum)}`)
    }
    await s.close()
  }
  expect(problems.length === 0, [...new Set(problems)].join(' | '))
})

test('Konfigurator: 375 px und 1440 px ohne seitliches Scrollen, in jedem Schritt', async () => {
  for (const width of [375, 1440]) {
    const s = await open({ viewport: { width, height: 800 } })
    await goto(s.page, '/konfigurator/')
    const k = konfig(s.page)
    if (width === 375) {
      await s.page.evaluate(() => document.querySelector('.konfig-tiles').scrollIntoView({ behavior: 'instant' }))
      await s.page.waitForTimeout(100)
      const stuck = await s.page.evaluate(() => window.innerHeight - document.querySelector('.konfig-summary').getBoundingClientRect().bottom)
      expect(Math.abs(stuck) < 1, `Preisleiste klebt nicht unten: ${stuck}`)
    }
    const wide = () => s.page.evaluate(() => [...document.querySelectorAll('.konfig *')].filter((el) => el.checkVisibility() && el.getBoundingClientRect().right > document.documentElement.clientWidth + 0.5 && !el.closest('.konfig-digit, .konfig-sr')).map((el) => el.className))
    await s.page.click('.konfig-step:not([hidden]) .konfig-hint .konfig-link')
    expect((await wide()).length === 0, `${width} geführter Einstieg: ${await wide()}`)
    await s.page.click('.konfig-back')
    for (let step = 1; step <= 6; step++) {
      expect((await k.step()) === step && (await wide()).length === 0, `${width} Schritt ${step}: ${await wide()}`)
      if (step === 3) await k.tile('multilingual')
      if (step < 6) await k.next()
    }
    await s.close()
  }
})

test('Konfigurator: Tastatur (Pfeiltasten wählen, Enter geht weiter, Leertaste toggelt)', async () => {
  const s = await open()
  await goto(s.page, '/konfigurator/')
  const k = konfig(s.page)
  await s.page.focus('input[name=siteType]:checked')
  await s.page.keyboard.press('ArrowDown')
  await s.page.waitForTimeout(50)
  const type = await s.page.evaluate(() => document.querySelector('input[name=siteType]:checked').value)
  expect(type === 'custom', type)
  await s.page.keyboard.press('Tab')
  expect((await s.page.evaluate(() => document.activeElement.className)).includes('konfig-next'), 'Tab erreicht „Weiter“ nicht')
  await s.page.keyboard.press('Enter')
  await s.page.waitForTimeout(150)
  expect((await k.step()) === 2, 'Enter geht nicht weiter')
  await s.page.keyboard.press('Tab')
  expect((await s.page.evaluate(() => document.activeElement.name)) === 'pages', 'Fokus nach Schrittwechsel: ' + (await s.page.evaluate(() => document.activeElement.outerHTML.slice(0, 60))))
  await s.page.keyboard.press('ArrowDown')
  await s.page.keyboard.press('Tab')
  await s.page.keyboard.press('Tab')
  await s.page.keyboard.press('Enter')
  await s.page.waitForTimeout(150)
  expect((await k.step()) === 3, 'Schritt ' + (await k.step()))
  await s.page.keyboard.press('Tab')
  await s.page.keyboard.press('Space')
  const chosen = await s.page.evaluate(() => [...document.querySelectorAll('input[name=features]:checked')].map((i) => i.value).join())
  expect(chosen === 'multilingual', chosen)
  expect((await k.price()) === 'nach Gespräch', await k.price())
  await s.close()
})

test('Konfigurator: Hinweis in Schritt 2 verlinkt die Firmenwebsite', async () => {
  const s = await open()
  await goto(s.page, '/konfigurator/')
  const k = konfig(s.page)
  await k.tile('landingpage')
  await k.next()
  const hint = await s.page.evaluate(() => document.querySelector('.konfig-step:not([hidden]) .konfig-hint')?.textContent)
  expect(hint === 'Mehr als eine Seite? Dann passt die Firmenwebsite.', hint)
  await s.page.click('.konfig-step:not([hidden]) .konfig-hint .konfig-link')
  await s.page.waitForTimeout(150)
  const type = await s.page.evaluate(() => document.querySelector('input[name=siteType]:checked').value)
  expect((await k.step()) === 1 && type === 'business', `Schritt ${await k.step()}, Typ ${type}`)
  expect((await k.price()) === "2'490", await k.price())
  await s.close()
})

test('Konfigurator: reduced motion ohne Zähler-Animation', async () => {
  const s = await open({ reducedMotion: 'reduce' })
  await goto(s.page, '/konfigurator/')
  const duration = await s.page.evaluate(() => getComputedStyle(document.querySelector('.konfig-digit-strip')).transitionDuration)
  expect(duration === '0s', duration)
  await s.close()
})

test('Konfigurator EN: /en/configurator/ vorgerendert, Hinweis englisch', async () => {
  const s = await open({ holdBundle: true })
  await s.page.goto(base + '/en/configurator/')
  const r = await s.page.evaluate(() => ({ lang: document.documentElement.lang, title: document.title, canonical: document.querySelector('link[rel=canonical]').href, alt: document.querySelector('link[hreflang="de-CH"]').href }))
  expect(r.lang === 'en' && r.title.startsWith('Project Configurator') && r.canonical === 'https://www.sin-digital.com/en/configurator/' && r.alt === 'https://www.sin-digital.com/konfigurator/', JSON.stringify(r))
  await s.page.click('.konfig-next')
  await s.page.waitForTimeout(150)
  const hint = await s.page.evaluate(() => document.getElementById('pending-submit-hint')?.textContent)
  expect(hint === 'One moment please, the form is being prepared …', hint)
  await s.close()
})

// ── Case studies ─────────────────────────────────────────────────────────────

test('Projekte: Liste und Startseiten-Logos ohne JavaScript, Logos verlinken auf Case Studies', async () => {
  const s = await open()
  await goto(s.page, '/projekte/', { hydrated: false })
  const list = await s.page.evaluate(() => ({
    rows: document.querySelectorAll('.proj-row').length,
    first: document.querySelector('.proj-row-link')?.textContent,
    modules: document.querySelectorAll('script[type="module"]').length,
    root: !!document.getElementById('root'),
  }))
  expect(list.rows === 4 && list.first === 'Street Food Compassion' && list.modules === 0 && !list.root, JSON.stringify(list))
  await goto(s.page, '/')
  const links = await s.page.evaluate(() => [...document.querySelectorAll('.client-logo-link')].map((a) => a.getAttribute('href')))
  expect(links.every((href) => href.startsWith('/projekte/')) && links.length === 4, links.join())
  await s.close()
})

test('Projekt: Vorher/Nachher-Slider per Tastatur und Maus (Inline-Script, kein React)', async () => {
  const s = await open()
  await goto(s.page, '/projekte/street-food-compassion/', { hydrated: false })
  const state = () => s.page.evaluate(() => ({ clip: document.querySelector('.ba-after').style.clipPath, left: document.querySelector('.ba-line').style.left, value: document.querySelector('.ba-range').value, modules: document.querySelectorAll('script[type="module"]').length }))
  let r = await state()
  expect(r.clip === 'inset(0px 0px 0px 50%)' && r.left === '50%' && r.modules === 0, JSON.stringify(r))
  await s.page.focus('.ba-range')
  for (let i = 0; i < 10; i++) await s.page.keyboard.press('ArrowRight')
  r = await state()
  expect(r.value === '60' && r.clip === 'inset(0px 0px 0px 60%)' && r.left === '60%', JSON.stringify(r))
  const range = s.page.locator('.ba-range').first()
  await range.scrollIntoViewIfNeeded()
  const box = await range.boundingBox()
  await range.click({ position: { x: box.width * 0.25, y: box.height / 2 }, force: true })
  r = await state()
  expect(Math.abs(Number(r.value) - 25) <= 2 && Math.abs(parseFloat(r.left) - 25) <= 2, JSON.stringify(r))
  await s.close()
})

test('Vorher/Nachher: mit dem Finger ziehen, auch neben dem Griff (Projekt und Startseite)', async () => {
  for (const path of ['/projekte/street-food-compassion/', '/']) {
    const s = await open({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true })
    await goto(s.page, path, { hydrated: path === '/' })
    const frame = s.page.locator('.ba-frame').first()
    await frame.scrollIntoViewIfNeeded()
    await s.page.waitForTimeout(900)
    const box = await frame.boundingBox()
    const y = box.y + box.height / 2
    const cdp = await s.page.context().newCDPSession(s.page)
    const touch = (type, share) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: box.x + box.width * share, y }] })
    const left = () => s.page.evaluate(() => parseFloat(document.querySelector('.ba-line').style.left))
    const seen = []
    await touch('touchStart', 0.2)
    for (const share of [0.3, 0.45, 0.6, 0.8]) {
      await touch('touchMove', share)
      await s.page.waitForTimeout(60)
      seen.push(await left())
    }
    await touch('touchEnd')
    const targets = await s.page.evaluate(() => { const f = document.querySelector('.ba-frame'); const b = f.getBoundingClientRect(); return document.elementFromPoint(b.left + b.width * 0.2, b.top + b.height / 2) === f })
    expect(targets && [30, 45, 60, 80].every((want, i) => Math.abs(seen[i] - want) < 2), `${path} ${targets} ${seen}`)
    await s.close()
  }
})

test('Projekt: Rundgang mit drei Vergleichen und drei neuen Bereichen, weitere Slider laden lazy und folgen dem Inline-Script', async () => {
  const s = await open()
  await goto(s.page, '/projekte/street-food-compassion/', { hydrated: false })
  const r = await s.page.evaluate(() => {
    const sliders = [...document.querySelectorAll('.proj-tour .ba')]
    return {
      sliders: sliders.length,
      lazy: sliders.every((el) => [...el.querySelectorAll('img')].every((img) => img.loading === 'lazy' && !img.hasAttribute('fetchpriority'))),
      first: document.querySelector('.ba img').getAttribute('fetchpriority'),
      names: [...document.querySelectorAll('.proj-tour-name')].map((el) => el.textContent).join('|'),
      diff: document.querySelectorAll('.proj-tour-diff dd').length,
      added: [...document.querySelectorAll('.proj-added-name')].map((el) => el.textContent).join('|'),
      tags: document.querySelectorAll('.proj-added-tag').length,
      scripts: document.querySelectorAll('script:not([type])').length,
      modules: document.querySelectorAll('script[type="module"]').length,
    }
  })
  expect(r.sliders === 3 && r.lazy && r.first === 'high' && r.names === 'Street Food Festivals|Der Verein|Kontakt' && r.diff === 6 && r.added === 'Badener Weihnachtszauber|Ausstellerbewerbung|Fondue-Chalet' && r.tags === 3 && r.modules === 0, JSON.stringify(r))
  const range = s.page.locator('.proj-tour .ba-range').nth(1)
  await range.scrollIntoViewIfNeeded()
  await range.focus()
  for (let i = 0; i < 5; i++) await s.page.keyboard.press('ArrowLeft')
  const moved = await s.page.evaluate(() => {
    const el = document.querySelectorAll('.proj-tour .ba')[1]
    return { clip: el.querySelector('.ba-after').style.clipPath, left: el.querySelector('.ba-line').style.left, other: document.querySelector('.ba .ba-line').style.left }
  })
  expect(moved.clip === 'inset(0px 0px 0px 45%)' && moved.left === '45%' && moved.other === '50%', JSON.stringify(moved))
  await s.close()
})

test('Projekt: ohne Vorher-Abschnitte heisst der Rundgang „Ein Blick in die Seite“, ohne „Neu“-Marke (DE und EN)', async () => {
  const s = await open()
  for (const [path, title, count] of [['/projekte/rh-haustechnik/', 'Ein Blick in die Seite', 4], ['/en/projects/coiffeur-zuerich/', 'A look inside the site', 3]]) {
    await goto(s.page, path, { hydrated: false })
    const r = await s.page.evaluate(() => ({ title: document.querySelector('.proj-tour-title').textContent, tours: document.querySelectorAll('.proj-tour').length, cards: document.querySelectorAll('.proj-added-card').length, tags: document.querySelectorAll('.proj-added-tag').length, alts: [...document.querySelectorAll('.proj-added-media img')].every((img) => img.alt.length > 5) }))
    expect(r.title === title && r.tours === 1 && r.cards === count && r.tags === 0 && r.alts, `${path} ${JSON.stringify(r)}`)
  }
  await s.close()
})

test('Startseite: Referenzen mit Vorher/Nachher, Tabs wechseln den Abschnitt, Regler bleibt stehen', async () => {
  const s = await open()
  await goto(s.page, '/')
  await s.page.locator('#work').scrollIntoViewIfNeeded()
  const state = () => s.page.evaluate(() => ({
    tabs: [...document.querySelectorAll('.showcase-tab')].map((b) => `${b.textContent}:${b.getAttribute('aria-pressed')}`).join('|'),
    before: document.querySelector('.showcase .ba-img').getAttribute('src'),
    after: document.querySelector('.showcase .ba-after img').getAttribute('src'),
    clip: document.querySelector('.showcase .ba-after').style.clipPath,
    link: document.querySelector('.showcase-links .btn-primary').getAttribute('href'),
    all: document.querySelector('.showcase-all').getAttribute('href'),
  }))
  let r = await state()
  expect(r.tabs === 'Startseite:true|Street Food Festivals:false|Der Verein:false|Kontakt:false' && r.before.includes('street-food-compassion-before-') && r.link === '/projekte/street-food-compassion/' && r.all === '/projekte/', JSON.stringify(r))
  await s.page.focus('.showcase .ba-range')
  for (let i = 0; i < 10; i++) await s.page.keyboard.press('ArrowRight')
  await s.page.click('.showcase-tab:nth-child(4)')
  r = await state()
  expect(r.tabs.endsWith('Kontakt:true') && r.before.includes('-s-kontakt-before-') && r.after.includes('-s-kontakt-1440') && r.clip === 'inset(0px 0px 0px 60%)', JSON.stringify(r))
  await goto(s.page, '/en/')
  r = await state()
  expect(r.tabs.startsWith('Home page:true') && r.link === '/en/projects/street-food-compassion/' && r.all === '/en/projects/', JSON.stringify(r))
  await s.close()
})

test('Projekt: ohne Vorher-Bild Cover und „Erste Website“, keine Lighthouse-Zahlen', async () => {
  const s = await open()
  await goto(s.page, '/projekte/coiffeur-zuerich/', { hydrated: false })
  const r = await s.page.evaluate(() => ({ slider: !!document.querySelector('.ba'), cover: !!document.querySelector('.proj-cover img'), label: document.querySelector('.proj-head .label').textContent, rings: document.querySelectorAll('.ring').length, facts: [...document.querySelectorAll('.proj-fact-value')].map((el) => el.textContent).join(','), text: document.body.textContent }))
  expect(!r.slider && r.cover && r.label.includes('Erste Website') && r.rings === 0 && r.facts === 'DE / EN' && !/Lighthouse/.test(r.text), JSON.stringify({ ...r, text: undefined }))
  await s.close()
})

test('Projekt: RH-Slider im Format des Vorher-Bilds (745 × 763), Alt-Texte, keine Kennzahlen-Box', async () => {
  for (const [path, beforeAlt] of [['/projekte/rh-haustechnik/', 'Alte Website von RH Haustechnik, März 2025'], ['/en/projects/rh-haustechnik/', 'Old RH Haustechnik website, March 2025']]) {
    const s = await open()
    await goto(s.page, path, { hydrated: false })
    const r = await s.page.evaluate(() => {
      const [before, after] = document.querySelectorAll('.ba-img')
      const frame = document.querySelector('.ba-frame').getBoundingClientRect()
      return {
        before: before.currentSrc.split('/').pop(),
        after: after.currentSrc.split('/').pop(),
        beforeAlt: before.alt,
        loaded: before.naturalWidth === 745 && after.naturalWidth >= 745,
        ratio: Math.round((frame.width / frame.height) * 1000) / 1000,
        width: Math.round(frame.width),
        metrics: !!document.querySelector('.proj-metrics'),
        year: document.querySelector('.proj-facts').textContent.includes('2026'),
      }
    })
    expect(r.before === 'rh-haustechnik-before-745.webp' && r.after.startsWith('rh-haustechnik-compare-') && r.beforeAlt === beforeAlt && r.loaded && Math.abs(r.ratio - 745 / 763) < 0.01 && r.width <= 745 && !r.metrics && r.year, `${path} ${JSON.stringify(r)}`)
    await s.close()
  }
})

test('Projekt: Credit „Yangzom“ bei Street Food Compassion (DE und EN)', async () => {
  for (const [path, label] of [['/projekte/street-food-compassion/', 'Umgesetzt mit'], ['/en/projects/street-food-compassion/', 'Built with']]) {
    const s = await open()
    await goto(s.page, path, { hydrated: false })
    const r = await s.page.evaluate(() => ({ pairs: [...document.querySelectorAll('.proj-facts div')].map((d) => d.querySelector('dt').textContent + '=' + d.querySelector('dd').textContent), link: !!document.querySelector('.proj-facts a') }))
    expect(r.pairs.includes(`${label}=Yangzom`) && !r.link, `${path} ${JSON.stringify(r)}`)
    await s.close()
  }
})

test('Projekt EN: /en/projects/<slug>/ vorgerendert, unbekannter Slug ist 404', async () => {
  const s = await open()
  await goto(s.page, '/en/projects/rh-haustechnik/', { hydrated: false })
  const r = await s.page.evaluate(() => ({ lang: document.documentElement.lang, title: document.title, canonical: document.querySelector('link[rel=canonical]').href, de: document.querySelector('link[hreflang="de-CH"]').href, crumb: document.querySelector('.page-breadcrumb').textContent.replace(/\s+/g, ' ').trim() }))
  expect(r.lang === 'en' && r.title.startsWith('RH Haustechnik: Case study') && r.canonical === 'https://www.sin-digital.com/en/projects/rh-haustechnik/' && r.de === 'https://www.sin-digital.com/projekte/rh-haustechnik/' && r.crumb.includes('Projects'), JSON.stringify(r))
  const response = await s.page.goto(base + '/projekte/gibt-es-nicht/')
  expect(response.status() === 404, String(response.status()))
  await s.close()
})

// ── Website check ────────────────────────────────────────────────────────────

const PSI = /googleapis\.com\/pagespeedonline/
const psiResult = {
  lighthouseResult: {
    finalDisplayedUrl: 'https://www.example.ch/',
    categories: { performance: { score: 0.72 }, accessibility: { score: 0.95 }, 'best-practices': { score: 1 }, seo: { score: 0.88 } },
    audits: {
      'largest-contentful-paint': { score: 0.3, numericValue: 4100 },
      'render-blocking-resources': { score: 0.2, details: { overallSavingsMs: 1800 } },
      'uses-responsive-images': { score: 0.5, details: { overallSavingsMs: 900, overallSavingsBytes: 500000 } },
      'meta-description': { score: 0 },
    },
  },
}
// Fulfils after a delay; a closed page is ignored (timeout test).
const fulfillJson = (route, status, body, delayMs = 0) =>
  setTimeout(() => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) }).catch(() => {}), delayMs)

const wc = (page) => ({
  rings: () => page.evaluate(() => [...document.querySelectorAll('.wc-result .ring-score')].map((el) => el.textContent).join('/')),
  tips: () => page.evaluate(() => [...document.querySelectorAll('.wc-tips strong')].map((el) => el.textContent)),
  error: () => page.evaluate(() => document.querySelector('.wc-error p')?.textContent || ''),
})

test('Website-Check: Fortschritt, Scores und drei Tipps nach Wirkung (API gemockt)', async () => {
  const s = await open()
  await s.page.route(PSI, (route) => fulfillJson(route, 200, psiResult, 2500))
  await goto(s.page, '/website-check/')
  await s.page.fill('#wc-url', 'www.example.ch')
  await s.page.click('.wc-submit')
  await s.page.waitForSelector('.wc-progress')
  const progress = await s.page.evaluate(() => ({ title: document.querySelector('.wc-progress-title').textContent, phase: document.querySelector('.wc-phase').textContent, disabled: document.getElementById('wc-url').disabled, btn: document.querySelector('.wc-submit').textContent }))
  expect(progress.title === 'Google misst gerade' && progress.phase === 'Verbindung zu PageSpeed Insights' && progress.disabled && progress.btn === 'Wird geprüft …', JSON.stringify(progress))
  await s.page.waitForSelector('.wc-result', { timeout: 10000 })
  const w = wc(s.page)
  expect((await w.rings()) === '72/95/100/88', await w.rings())
  const tips = await w.tips()
  expect(tips.join('|') === 'CSS und Scripts blockieren den ersten Eindruck|Der grösste Inhalt erscheint spät|Bilder sind zu gross für den Bildschirm', tips.join('|'))
  const r = await s.page.evaluate(() => ({ host: document.querySelector('.wc-result-host').textContent, focused: document.activeElement.className, cta: [...document.querySelectorAll('.wc-cta-actions a')].map((a) => a.getAttribute('href')).join() }))
  expect(r.host === 'www.example.ch' && r.focused === 'wc-result' && r.cta === '/#contact,/konfigurator/', JSON.stringify(r))
  await s.close()
})

test('Website-Check: ungültige Adresse, nicht erreichbar, Rate-Limit, Timeout', async () => {
  const s = await open()
  let calls = 0
  let mode = 'unreachable'
  await s.page.route(PSI, (route) => {
    calls++
    if (mode === 'unreachable') fulfillJson(route, 400, { error: { message: 'Lighthouse returned error: FAILED_DOCUMENT_REQUEST' } })
    else if (mode === 'rate') fulfillJson(route, 429, { error: { message: 'Quota exceeded' } })
    else fulfillJson(route, 200, psiResult, 6000)
  })
  await goto(s.page, '/website-check/')
  const w = wc(s.page)
  await s.page.fill('#wc-url', 'keine adresse')
  await s.page.click('.wc-submit')
  const invalid = await s.page.evaluate(() => document.getElementById('wc-url-error')?.textContent)
  expect(invalid?.startsWith('Bitte geben Sie eine gültige Adresse') && calls === 0, `${invalid} / Aufrufe ${calls}`)
  await s.page.fill('#wc-url', 'www.example.ch')
  await s.page.click('.wc-submit')
  await s.page.waitForSelector('.wc-error')
  expect((await w.error()).startsWith('Google konnte diese Adresse nicht laden'), await w.error())
  mode = 'rate'
  await s.page.click('.wc-error .wc-again')
  await s.page.click('.wc-submit')
  await s.page.waitForSelector('.wc-error')
  expect((await w.error()).startsWith('Gerade laufen zu viele Prüfungen'), await w.error())
  mode = 'slow'
  await s.page.evaluate(() => {
    window.__psiTimeoutMs = 1500
  })
  await s.page.click('.wc-error .wc-again')
  await s.page.click('.wc-submit')
  await s.page.waitForSelector('.wc-error', { timeout: 8000 })
  expect((await w.error()).startsWith('Die Messung hat zu lange gedauert'), await w.error())
  await s.close()
})

test('Website-Check vor Hydration: Eingabe und Absenden werden nachgeholt', async () => {
  const s = await open({ holdBundle: true })
  await s.page.route(PSI, (route) => fulfillJson(route, 200, psiResult, 300))
  await s.page.goto(base + '/website-check/')
  await s.page.fill('#wc-url', 'www.example.ch')
  await s.page.click('.wc-submit')
  await s.page.waitForTimeout(150)
  expect(await s.page.evaluate(() => !!document.getElementById('pending-submit-hint')), 'kein Hinweis')
  s.releaseBundle()
  await s.page.waitForSelector('.wc-result', { timeout: 15000 })
  expect((await wc(s.page).rings()) === '72/95/100/88', await wc(s.page).rings())
  await s.close()
})

test('Website-Check: Enter sendet, reduced motion ohne Animation, EN-Seite', async () => {
  const s = await open({ reducedMotion: 'reduce' })
  await s.page.route(PSI, (route) => fulfillJson(route, 200, psiResult, 2000))
  await goto(s.page, '/website-check/')
  await s.page.focus('#wc-url')
  await s.page.keyboard.type('www.example.ch')
  await s.page.keyboard.press('Enter')
  await s.page.waitForSelector('.wc-bar-fill')
  const bar = await s.page.evaluate(() => getComputedStyle(document.querySelector('.wc-bar-fill')).transitionDuration)
  expect(bar === '0s', bar)
  await s.page.waitForSelector('.wc-result', { timeout: 10000 })
  const ring = await s.page.evaluate(() => getComputedStyle(document.querySelector('.wc-result .ring-value')).animationName)
  expect(ring === 'none', ring)
  await s.page.goto(base + '/en/website-check/')
  const r = await s.page.evaluate(() => ({ lang: document.documentElement.lang, title: document.title, label: document.querySelector('.wc-label').textContent, footer: document.querySelector('.footer-links a').getAttribute('href') }))
  expect(r.lang === 'en' && r.title.startsWith('Website Check') && r.label === 'Address of your website' && r.footer === '/en/website-check/', JSON.stringify(r))
  await s.close()
})

test('Website-Check: „Diese Seite selbst nachmessen“ startet mit www.sin-digital.com (Knopf und Link der Startseite, DE und EN)', async () => {
  for (const [home, label] of [['/', 'Diese Seite selbst nachmessen'], ['/en/', 'Measure this site yourself']]) {
    const s = await open()
    const measured = []
    await s.page.route(PSI, (route) => {
      measured.push(new URL(route.request().url()).searchParams.get('url'))
      fulfillJson(route, 200, psiResult, 200)
    })
    await goto(s.page, home)
    const link = s.page.locator('.local2-check')
    expect((await link.textContent()) === label, await link.textContent())
    await link.click()
    await s.page.waitForSelector('.wc-result', { timeout: 15000 })
    expect((await s.page.inputValue('#wc-url')) === 'www.sin-digital.com', 'Feld nicht ausgefüllt')
    await s.page.click('.wc-self')
    await s.page.waitForSelector('.wc-progress')
    await s.page.waitForSelector('.wc-result')
    expect(measured.length === 2 && measured.every((url) => /^https:\/\/www\.sin-digital\.com\/?$/.test(url)), measured.join())
    await s.close()
  }
  const s = await open()
  let calls = 0
  await s.page.route(PSI, (route) => (calls++, fulfillJson(route, 200, psiResult)))
  await goto(s.page, '/website-check/')
  await s.page.waitForTimeout(300)
  expect(calls === 0, 'misst ohne Klick')
  await s.close()
})

// ── Commitments, request bar, device switch ──────────────────────────────────

test('Versprechen: drei Aussagen im Kontaktbereich und im Konfigurator, Links treffen die AGB-Ziffern', async () => {
  const s = await open()
  const read = () => s.page.evaluate(() => [...document.querySelectorAll('.contact-form .promises li')].map((li) => [li.firstChild.textContent, li.querySelector('a').getAttribute('href')]))
  await goto(s.page, '/konfigurator/?typ=landingpage')
  for (let i = 0; i < 5; i++) await konfig(s.page).next()
  const inConfigurator = await read()
  await goto(s.page, '/en/')
  const english = await read()
  await goto(s.page, '/')
  const german = await read()
  expect(german.length === 3 && JSON.stringify(german) === JSON.stringify(inConfigurator) && english.length === 3 && english[2][0].includes('optional'), JSON.stringify([german, inConfigurator, english]))
  await goto(s.page, '/agb.html')
  const clauses = await s.page.evaluate((links) => links.map((href) => document.querySelector(href.slice(href.indexOf('#')))?.textContent || ''), german.map((item) => item[1]))
  expect(clauses[0].includes('gemäss Angebot') && clauses[1].includes('Nach vollständiger Bezahlung gehen die Rechte') && clauses[2].includes('Hosting und Wartung sind optional'), JSON.stringify(clauses.map((c) => c.slice(0, 80))))
  await s.close()
})

test('Handy-Leiste: erst nach dem Hero, weg im Kontaktbereich, im Menü verdeckt, nie am Desktop', async () => {
  const s = await open({ viewport: { width: 375, height: 812 }, reducedMotion: 'reduce' })
  const shown = () => s.page.locator('#mobile-bar').isVisible()
  const scrollTo = async (selector) => {
    await s.page.evaluate((sel) => window.scrollTo({ top: document.querySelector(sel).getBoundingClientRect().top + window.scrollY, behavior: 'instant' }), selector)
    await s.page.waitForTimeout(250)
  }
  for (const [path, middle, end] of [['/', '#projects', '#contact'], ['/en/', '#faq', '#contact'], ['/projekte/rh-haustechnik/', '.proj-story', '.proj-cta'], ['/projekte/', '.proj-row:nth-child(2)', '.proj-cta'], ['/wartung/', '.care-faq', '.site-footer']]) {
    await goto(s.page, path, { hydrated: path === '/' || path === '/en/' })
    await s.page.waitForTimeout(200)
    expect(!(await shown()), `${path}: schon am Seitenanfang sichtbar`)
    await scrollTo(middle)
    expect(await shown(), `${path}: fehlt bei ${middle}`)
    const links = await s.page.evaluate(() => [...document.querySelectorAll('#mobile-bar a')].map((a) => [a.getAttribute('href'), a.offsetHeight >= 44]))
    expect(links[0][0].endsWith('#contact') && links[1][0].includes('konfigurator') !== path.startsWith('/en/') && links.every((l) => l[1]), JSON.stringify(links))
    await scrollTo(end)
    expect(!(await shown()), `${path}: verdeckt ${end}`)
  }
  await goto(s.page, '/')
  await scrollTo('#projects')
  await s.page.click('#hamburger')
  const top = await s.page.evaluate(() => !!document.elementFromPoint(100, 790).closest('#mobile-menu'))
  expect(top, 'Leiste liegt über dem Menü')
  await s.page.keyboard.press('Escape')
  await s.page.click('#mobile-bar .btn-primary')
  await s.page.waitForTimeout(1500)
  expect(!(await shown()) && (await s.page.evaluate(() => Math.abs(document.querySelector('#contact').getBoundingClientRect().top - 70) < 2)), 'Knopf führt nicht zum Kontakt')
  await goto(s.page, '/konfigurator/')
  expect((await s.page.locator('#mobile-bar').count()) === 0, 'Leiste im Konfigurator')
  await s.page.setViewportSize({ width: 1440, height: 900 })
  await goto(s.page, '/')
  await scrollTo('#projects')
  expect(!(await shown()), 'am Desktop sichtbar')
  await s.close()
})

test('Projekt: Geräte-Umschalter mit echten Bildern je Projekt (Klick, Tastatur, ohne React)', async () => {
  for (const width of [375, 1440]) {
    const s = await open({ viewport: { width, height: 812 } })
    for (const { slug } of projects) {
      await goto(s.page, `/projekte/${slug}/`, { hydrated: false })
      const visible = async () => {
        const img = s.page.locator('.proj-device-stage img:visible')
        await img.scrollIntoViewIfNeeded()
        await s.page.waitForFunction(() => [...document.querySelectorAll('.proj-device-stage img')].find((i) => i.offsetWidth)?.naturalWidth > 0)
        return img.evaluate((i) => ({ id: i.dataset.device, file: i.currentSrc.split('/').pop(), ratio: Math.abs(i.offsetWidth / i.offsetHeight - i.naturalWidth / i.naturalHeight) < 0.02, fits: document.documentElement.scrollWidth <= innerWidth }))
      }
      const seen = [await visible()]
      await s.page.click('label[for="device-phone"]')
      const views = ['phone', 'tablet', 'desktop']
      for (let i = 1; i < views.length; i++) {
        await s.page.keyboard.press('ArrowRight')
        seen.push(await visible())
      }
      expect((await s.page.locator('.proj-device-tabs label').count()) === views.length && seen.map((v) => v.id).join() === views.join() && seen.every((v) => v.id === 'desktop' || v.file.includes(`-${v.id}-`)) && seen.every((v) => v.ratio && v.fits), `${slug} ${width}: ${JSON.stringify(seen)}`)
    }
    expect(s.messages.length === 0, s.messages.join())
    await s.close()
  }
})

// ── Maintenance ──────────────────────────────────────────────────────────────

test('Wartung: drei Pakete ohne JavaScript, Preise aus maintenance.js, FAQ-Schema', async () => {
  const s = await open()
  await goto(s.page, '/wartung/', { hydrated: false })
  const r = await s.page.evaluate(() => ({
    plans: [...document.querySelectorAll('.care-plan-name')].map((el) => el.textContent).join(','),
    prices: [...document.querySelectorAll('.care-price-monthly .care-amount')].map((el) => el.textContent).join(','),
    featured: document.querySelector('.care-plan.is-featured .care-plan-name')?.textContent,
    modules: document.querySelectorAll('script[type="module"]').length,
    faq: document.querySelectorAll('details.care-faq-item').length,
    schemaFaq: [...document.querySelectorAll('script[type="application/ld+json"]')]
      .map((el) => JSON.parse(el.textContent))
      .flat()
      .find((item) => item['@type'] === 'FAQPage')?.mainEntity.map((q) => q.name),
    second: document.querySelectorAll('details.care-faq-item summary')[1]?.textContent,
  }))
  expect(
    r.plans === 'Basis,Business,Premium' && r.prices === 'CHF 39,CHF 79,CHF 129' && r.featured === 'Business' && r.modules === 0 && r.faq === 9 &&
      r.schemaFaq?.length === 9 && r.schemaFaq[1] === 'Wie lange läuft der Vertrag, und wie kann ich kündigen?' && r.second?.includes('Wie lange läuft der Vertrag'),
    JSON.stringify(r),
  )
  await s.close()
})

test('Wartung: Jahres-Toggle per CSS (nur wenn ein Jahrespreis konfiguriert ist)', async () => {
  const s = await open()
  await goto(s.page, '/wartung/', { hydrated: false })
  const hasToggle = await s.page.evaluate(() => !!document.querySelector('.care-toggle'))
  if (hasToggle) {
    await s.page.click('label[for="billing-yearly"]')
    const r = await s.page.evaluate(() => ({
      monthly: getComputedStyle(document.querySelector('.care-price-monthly')).display,
      yearly: getComputedStyle(document.querySelector('.care-price-yearly')).display,
      prices: [...document.querySelectorAll('.care-price-yearly .care-amount')].map((el) => el.textContent).join(','),
      save: document.querySelector('.care-save')?.textContent,
      response: [...document.querySelectorAll('.care-plan-rows div:last-child dd')].map((el) => el.textContent).join('|'),
    }))
    expect(
      r.monthly === 'none' && r.yearly === 'block' && r.prices === "CHF 390,CHF 790,CHF 1'290" && r.save === '2 Monate geschenkt' &&
        r.response === 'max. 3 Werktage|max. 2 Werktage|max. 1 Werktag, priorisiert',
      JSON.stringify(r),
    )
  } else {
    const yearly = await s.page.evaluate(() => document.querySelectorAll('.care-price-yearly').length)
    expect(yearly === 0, 'Jahrespreise ohne Toggle')
  }
  await s.close()
})

test('Wartung: FAQ per <details>, nur eins offen, Tastatur', async () => {
  const s = await open()
  await goto(s.page, '/wartung/', { hydrated: false })
  const items = s.page.locator('details.care-faq-item')
  await items.nth(0).locator('summary').click()
  await items.nth(1).locator('summary').click()
  let state = await s.page.evaluate(() => [...document.querySelectorAll('details.care-faq-item')].map((d) => d.open))
  expect(state[1] === true && state[0] === false, state.join(','))
  await items.nth(2).locator('summary').focus()
  await s.page.keyboard.press('Enter')
  state = await s.page.evaluate(() => [...document.querySelectorAll('details.care-faq-item')].map((d) => d.open))
  expect(state[2] === true && state[1] === false, state.join(','))
  await s.close()
})

test('Startseite: Partner-Stufen kommen aus maintenance.js', async () => {
  const s = await open()
  await goto(s.page, '/')
  const tiers = await s.page.evaluate(() => [...document.querySelectorAll('.care-tier-title')].map((el) => el.textContent).join('|'))
  expect(tiers === 'Basis Care, CHF 39/Monat|Business Care, CHF 79/Monat|Premium Care, CHF 129/Monat', tiers)
  await s.close()
})

const contactValues = (page) =>
  page.evaluate(() => ({
    subject: document.getElementById('contact-subject').value,
    message: document.getElementById('contact-message').value,
    hash: location.hash,
    y: window.scrollY,
  }))

// Start page cards and configurator tiles, name -> amount after "CHF", read from the rendered pages.
const homeTypePrices = (page) =>
  page.evaluate(() =>
    Object.fromEntries(
      [...document.querySelectorAll('.pakete-grid .paket-card:not(.paket-partner)')].map((card) => [
        card.querySelector('.paket-name').textContent,
        card.querySelector('.paket-price strong').textContent.match(/CHF\s*([\d']+)/)?.[1],
      ]),
    ),
  )
const configuratorTypePrices = (page) =>
  page.evaluate(() =>
    Object.fromEntries(
      [...document.querySelectorAll('label.konfig-tile:has(input[name=siteType])')].map((tile) => [
        tile.querySelector('.konfig-tile-name').textContent,
        tile.querySelector('.konfig-tile-price').textContent.match(/CHF\s*([\d']+)/)?.[1],
      ]),
    ),
  )

test('Startseite: vier Seitentypen mit denselben Einstiegspreisen wie im Konfigurator, Buttons mit vorgewähltem Typ (DE und EN)', async () => {
  const problems = []
  const cases = [
    ['/', '/konfigurator/', ['/konfigurator/?typ=landingpage', '/konfigurator/?typ=onepager', '/konfigurator/?typ=firmenwebsite', '/konfigurator/?typ=individuell']],
    ['/en/', '/en/configurator/', ['/en/configurator/?type=landing-page', '/en/configurator/?type=one-pager', '/en/configurator/?type=business-website', '/en/configurator/?type=custom']],
  ]
  for (const [home, configurator, hrefs] of cases) {
    const s = await open()
    await goto(s.page, home, { hydrated: false })
    const onHome = await homeTypePrices(s.page)
    const links = await s.page.evaluate(() => [...document.querySelectorAll('.pakete-grid .paket-card:not(.paket-partner) .paket-cta')].map((a) => a.getAttribute('href')))
    const custom = await s.page.evaluate(() => document.querySelectorAll('.pakete-grid .paket-custom').length)
    await goto(s.page, configurator, { hydrated: false })
    const inConfigurator = await configuratorTypePrices(s.page)
    if (JSON.stringify(onHome) !== JSON.stringify(inConfigurator)) problems.push(`${home}: ${JSON.stringify(onHome)} ≠ ${JSON.stringify(inConfigurator)}`)
    if (Object.values(onHome).join() !== ENTRY_PRICES.join()) problems.push(`${home}: Preise ${Object.values(onHome).join()}`)
    if (links.join() !== hrefs.join()) problems.push(`${home}: Links ${links.join()}`)
    if (custom !== 1) problems.push(`${home}: Individuell / Plattform nicht als eigene Zeile`)
    await s.close()
  }
  expect(problems.length === 0, problems.join(' | '))
})

test('Startseite → Konfigurator: Typ vorgewählt, Individuell mit Erstgespräch (DE und EN)', async () => {
  const s = await open()
  await goto(s.page, '/')
  await s.page.click('.paket-cta[href="/konfigurator/?typ=firmenwebsite"]')
  await s.page.waitForFunction(() => window.__VITE_REACT_SSG_CONTEXT__ && location.pathname === '/konfigurator/')
  await s.page.waitForTimeout(200)
  const k = konfig(s.page)
  let r = await s.page.evaluate(() => document.querySelector('input[name=siteType]:checked').value)
  expect(r === 'business' && (await k.price()) === "2'490", `${r} ${await k.price()}`)
  await goto(s.page, '/en/')
  await s.page.click('.paket-cta[href="/en/configurator/?type=custom"]')
  await s.page.waitForFunction(() => window.__VITE_REACT_SSG_CONTEXT__ && location.pathname === '/en/configurator/')
  await s.page.waitForTimeout(200)
  r = await s.page.evaluate(() => document.querySelector('input[name=siteType]:checked').value)
  const sum = await k.summary()
  expect(
    r === 'custom' && (await k.price()) === 'after a call' && sum.offer === 'We get in touch within 24 hours to arrange a first call. You get the fixed price after the call.',
    `${r} ${JSON.stringify(sum)}`,
  )
  await s.close()
})

test('Konfigurator: ?typ= wählt nach der Hydration vor, eine frühere Auswahl gewinnt', async () => {
  let s = await open({ holdBundle: true })
  await s.page.goto(base + '/konfigurator/?typ=onepager')
  s.releaseBundle()
  await s.page.waitForFunction(() => window.__VITE_REACT_SSG_CONTEXT__)
  await s.page.waitForTimeout(150)
  let k = konfig(s.page)
  let r = await s.page.evaluate(() => document.querySelector('input[name=siteType]:checked').value)
  expect(r === 'onepager' && (await k.price()) === "1'290", `${r} ${await k.price()}`)
  await s.close()

  s = await open({ holdBundle: true })
  await s.page.goto(base + '/konfigurator/?typ=onepager')
  k = konfig(s.page)
  await k.tile('landingpage')
  s.releaseBundle()
  await s.page.waitForFunction(() => window.__VITE_REACT_SSG_CONTEXT__)
  await s.page.waitForTimeout(150)
  r = await s.page.evaluate(() => document.querySelector('input[name=siteType]:checked').value)
  expect(r === 'landingpage' && (await k.price()) === '990', `${r} ${await k.price()}`)
  await s.close()
})

test('Startseite: Partner-Button springt zum Formular und füllt Betreff und Nachricht vor', async () => {
  const s = await open()
  await goto(s.page, '/')
  const buttons = await s.page.evaluate(() => [...document.querySelectorAll('.paket-cta[href^="#"]')].map((a) => `${a.textContent}→${a.getAttribute('href')}`).join('|'))
  expect(buttons === 'Partner anfragen→#contact-partner', buttons)
  await s.page.click('.paket-cta[href="#contact-partner"]')
  await s.page.waitForTimeout(200)
  const r = await contactValues(s.page)
  expect(r.subject === 'Anfrage Paket Partner' && r.message.includes('ab CHF 39 pro Monat') && r.hash === '#contact-partner' && r.y > 0, JSON.stringify(r))
  await s.close()
})

test('Startseite: Partner-Button vor der Hydration, Formular füllt sich nach dem Laden von React', async () => {
  const s = await open({ holdBundle: true })
  await s.page.goto(base + '/')
  await s.page.click('.paket-cta[href="#contact-partner"]')
  await s.page.waitForTimeout(200)
  let r = await contactValues(s.page)
  expect(r.hash === '#contact-partner' && r.subject === '' && r.y > 0, JSON.stringify(r))
  s.releaseBundle()
  await s.page.waitForFunction(() => document.getElementById('contact-subject').value !== '')
  r = await contactValues(s.page)
  expect(r.subject === 'Anfrage Paket Partner' && r.message.includes('ab CHF 39 pro Monat'), JSON.stringify(r))
  await s.close()
})

test('Startseite EN: Partner-Button füllt englisch vor, Anfrage schickt den Betreff mit', async () => {
  const s = await open({ turnstile: { token: 'tok' } })
  const sent = mockEmailJs(s.page)
  await goto(s.page, '/en/')
  await s.page.click('.paket-cta[href="#contact-partner"]')
  await s.page.waitForTimeout(200)
  const r = await contactValues(s.page)
  expect(r.subject === 'Enquiry: Partner package' && r.message.includes('from CHF 39 per month'), JSON.stringify(r))
  await s.page.fill('#contact-name', 'Max')
  await s.page.fill('#contact-email', 'max@example.ch')
  await s.page.check('#privacy-consent')
  await s.page.click('#contactForm button[type="submit"]')
  await s.page.waitForFunction(() => document.getElementById('form-status').style.display === 'block')
  const p = sent.payload?.template_params
  expect(p && p.subject === 'Enquiry: Partner package' && p.message.startsWith('Hello') && p.configuration === '', JSON.stringify(p))
  await s.close()
})

// The old packages are gone everywhere: sources, README and what the build ships (HTML incl.
// meta and JSON-LD, client bundles, sitemap). Case-sensitive, so "pro Monat" stays allowed.
test('Pakete: Basic, Growth und Pro kommen nirgends mehr vor (Quellen und Build)', async () => {
  const OLD = /\b(Basic|Growth|Pro)\b/
  const roots = [path.join(ROOT, 'src'), path.join(ROOT, 'public'), DIST, path.join(ROOT, 'index.html'), path.join(ROOT, 'README.md')]
  const hits = []
  const walk = (entry) => {
    const stat = fs.statSync(entry)
    if (stat.isDirectory()) return fs.readdirSync(entry).forEach((name) => walk(path.join(entry, name)))
    if (!/\.(html|js|jsx|mjs|json|xml|css|txt|md)$/.test(entry)) return
    fs.readFileSync(entry, 'utf8')
      .split('\n')
      .forEach((line, i) => {
        const m = OLD.exec(line)
        if (m) hits.push(`${path.relative(ROOT, entry)}:${i + 1} „${line.slice(Math.max(0, m.index - 30), m.index + 30).trim()}“`)
      })
  }
  roots.forEach(walk)
  expect(hits.length === 0, hits.slice(0, 10).join(' | '))
})

test('Startseite: Prozess-Timeline mit 6 Schritten, Link zur Wartung, HowTo-Schema, kein Badge', async () => {
  for (const [path, care] of [['/', '/wartung/'], ['/en/', '/en/maintenance/']]) {
    const s = await open()
    await goto(s.page, path)
    const r = await s.page.evaluate(() => ({
      steps: document.querySelectorAll('.timeline-step').length,
      oldGrid: document.querySelectorAll('.prozess-grid').length,
      link: document.querySelector('.timeline-link')?.getAttribute('href'),
      badge: document.querySelectorAll('.avail').length,
      howTo: [...document.querySelectorAll('script[type="application/ld+json"]')]
        .map((el) => JSON.parse(el.textContent))
        .flat()
        .find((item) => item['@type'] === 'HowTo')?.step.length,
    }))
    expect(r.steps === 6 && r.oldGrid === 0 && r.link === care && r.badge === 0 && r.howTo === 6, `${path} ${JSON.stringify(r)}`)
    await s.close()
  }
})

// "WE CREATE FUTURE" as real, readable h1 text (not aria-hidden), prices from the price data
// and the care plans, no decoration, no horizontal scrolling at 375 and 1440 px.
test('Startseite: Hero „We create future“ als echter h1-Text, Preise aus den Daten, ohne Deko (DE und EN)', async () => {
  const price = chf(Math.min(...siteTypes.map((type) => type.priceFrom)))
  const care = chf(Math.min(...carePlans.map((plan) => plan.monthly)))
  const cases = [
    ['/', 'Zürich', [`ab CHF ${price}`, `ab CHF ${care} / Monat`], '/konfigurator/'],
    ['/en/', 'Zurich', [`from CHF ${price}`, `from CHF ${care} / month`], '/en/configurator/'],
  ]
  for (const [path, word, prices, configurator] of cases) {
    for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
      const s = await open({ viewport })
      await goto(s.page, path, { hydrated: false })
      const r = await s.page.evaluate(() => {
        const h1 = document.querySelector('h1')
        return {
          h1: document.querySelectorAll('h1').length,
          title: h1.textContent.trim(),
          lang: h1.getAttribute('lang'),
          hidden: !!h1.closest('[aria-hidden]') || !!h1.querySelector('[aria-hidden]'),
          eyebrow: document.querySelector('.hero1-eyebrow').textContent,
          trust: document.querySelector('.hero1-trust').textContent,
          items: document.querySelectorAll('.hero1-trust li').length,
          checks: /[✓✔]/.test(document.querySelector('#hero').textContent),
          placeholders: /[{}]/.test(document.querySelector('#hero').textContent),
          links: [...document.querySelectorAll('#hero a')].map((a) => a.getAttribute('href')),
          extras: document.querySelectorAll('#hero img, #hero input, #hero button, #hero figure, #hero aside, #hero svg').length,
          deco: document.querySelectorAll('.blob, .hero-scan, .line, .big-number, .big-number-center, .big-number-right, .circle-bg, .rotating-circle, .decorative-box, .contact-big-number, .scroll-indicator').length,
          doubleTitles: document.querySelectorAll('main .section-title, main .contact-title').length,
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          heroOverflow: [...document.querySelectorAll('#hero *')].some((el) => el.getBoundingClientRect().right > document.documentElement.clientWidth + 0.5),
          overlap: document.querySelector('.hero1-eyebrow').getBoundingClientRect().bottom > h1.getBoundingClientRect().top,
        }
      })
      expect(
        r.h1 === 1 && r.title.replace(/\s+/g, ' ') === 'We create future' && r.lang === 'en' && !r.hidden && r.eyebrow.includes(word) &&
          prices.every((p) => r.trust.includes(p)) && r.items === 4 && !r.checks && !r.placeholders && r.links.join('|') === configurator &&
          r.extras === 0 && r.deco === 0 && r.doubleTitles === 0 && r.overflow === 0 && !r.heroOverflow && !r.overlap,
        `${path} ${viewport.width} ${JSON.stringify(r)}`,
      )
      await s.close()
    }
  }
})

test('Startseite: Hero ohne Einblenden bei reduced motion, h1 blendet nie ein', async () => {
  for (const reducedMotion of ['reduce', 'no-preference']) {
    const s = await open({ reducedMotion })
    await goto(s.page, '/', { hydrated: false })
    const r = await s.page.evaluate(() => ({
      title: getComputedStyle(document.querySelector('.hero1-title')).animationName,
      side: getComputedStyle(document.querySelector('.hero1-side')).animationName,
    }))
    const ok = r.title === 'none' && (reducedMotion === 'reduce' ? r.side === 'none' : r.side !== 'none')
    expect(ok, `${reducedMotion} ${JSON.stringify(r)}`)
    await s.close()
  }
})

test('Timeline: vorgerendert ohne aktiven Schritt, Linie grau', async () => {
  const s = await open({ holdBundle: true })
  await goto(s.page, '/', { hydrated: false })
  const r = await s.page.evaluate(() => ({
    current: document.querySelectorAll('.timeline-step[aria-current]').length,
    active: document.querySelectorAll('.timeline-step.is-active, .timeline-step.is-passed').length,
    fill: getComputedStyle(document.querySelector('.timeline-fill')).transform,
    track: getComputedStyle(document.querySelector('.timeline-step'), '::before').backgroundColor,
  }))
  s.releaseBundle()
  expect(r.current === 0 && r.active === 0 && r.fill === 'matrix(1, 0, 0, 0, 0, 0)' && r.track === 'rgba(255, 255, 255, 0.12)', JSON.stringify(r))
  await s.close()
})

// Scrolls so that the reference line (50 % of the viewport) lies between dot `index` and the
// next one (or below dot 06), then reports the timeline state.
async function timelineAt(page, index) {
  await page.evaluate((i) => {
    const dots = [...document.querySelectorAll('.timeline-dot')].map((d) => { const r = d.getBoundingClientRect(); return r.top + r.height / 2 + window.scrollY })
    const y = i < 0 ? dots[0] - 200 : i >= dots.length - 1 ? dots[dots.length - 1] + 150 : (dots[i] + dots[i + 1]) / 2
    window.scrollTo({ top: y - window.innerHeight / 2, behavior: 'instant' })
  }, index)
  await page.waitForTimeout(400) // rAF plus the 250 ms transitions
  return page.evaluate(() => {
    const steps = [...document.querySelectorAll('.timeline-step')]
    const dots = [...document.querySelectorAll('.timeline-dot')].map((d) => { const r = d.getBoundingClientRect(); return r.top + r.height / 2 })
    const fill = document.querySelector('.timeline-fill').getBoundingClientRect()
    const name = steps.find((st) => st.getAttribute('aria-current'))?.querySelector('.timeline-name')
    return {
      current: steps.map((st, i) => (st.getAttribute('aria-current') === 'step' ? i : -1)).filter((i) => i >= 0),
      passed: steps.map((st, i) => (st.classList.contains('is-passed') ? i : -1)).filter((i) => i >= 0),
      fillTop: Math.round(fill.top - dots[0]),
      fillBottom: Math.round(fill.bottom),
      reference: Math.round(window.innerHeight / 2),
      lastDot: Math.round(dots[dots.length - 1]),
      color: name && getComputedStyle(name).color,
      transform: name && getComputedStyle(name).transform,
    }
  })
}

test('Timeline: Linie folgt der Bildschirmmitte, genau ein aktiver Schritt (aria-current)', async () => {
  for (const path of ['/', '/en/']) {
    const s = await open()
    await goto(s.page, path)
    await s.page.evaluate(() => {
      window.__shift = 0
      new PerformanceObserver((list) => list.getEntries().forEach((e) => (window.__shift += e.value))).observe({ type: 'layout-shift', buffered: true })
    })
    const before = await timelineAt(s.page, -1)
    expect(before.current.length === 0, `${path} vor Punkt 01: ${JSON.stringify(before)}`)
    const third = await timelineAt(s.page, 2)
    expect(
      third.current.join() === '2' && third.passed.join() === '0,1' && Math.abs(third.fillBottom - third.reference) <= 2 && Math.abs(third.fillTop) <= 1 &&
        third.color === 'rgb(193, 255, 114)' && third.transform.startsWith('matrix(1.06'),
      `${path} Schritt 3: ${JSON.stringify(third)}`,
    )
    const first = await timelineAt(s.page, 0)
    expect(first.current.join() === '0' && first.passed.length === 0 && Math.abs(first.fillBottom - first.reference) <= 2, `${path} zurück zu Schritt 1: ${JSON.stringify(first)}`)
    const end = await timelineAt(s.page, 5)
    expect(end.current.join() === '5' && Math.abs(end.fillBottom - end.lastDot) <= 1, `${path} nach Punkt 06: ${JSON.stringify(end)}`)
    const others = await s.page.evaluate(() => [...document.querySelectorAll('.timeline-step:not(.is-active) .timeline-name')].map((n) => getComputedStyle(n).color + '|' + getComputedStyle(n).transform))
    expect(others.every((v) => v === 'rgb(255, 255, 255)|none'), others.join())
    const shift = await s.page.evaluate(() => window.__shift)
    expect(shift === 0, `${path} Layout-Shift beim Scrollen: ${shift}`)
    await s.close()
  }
})

test('Timeline: reduced motion ohne Hervorhebung, Linie ganz grün', async () => {
  const s = await open({ reducedMotion: 'reduce' })
  await goto(s.page, '/')
  const r = await timelineAt(s.page, 2)
  const css = await s.page.evaluate(() => ({
    track: [...document.querySelectorAll('.timeline-step')].slice(0, 5).map((st) => getComputedStyle(st, '::before').backgroundColor),
    fill: getComputedStyle(document.querySelector('.timeline-fill')).display,
    names: [...document.querySelectorAll('.timeline-name')].map((n) => getComputedStyle(n).transform + '|' + getComputedStyle(n).color),
  }))
  expect(
    r.current.length === 0 && css.track.every((c) => c === 'rgb(193, 255, 114)') && css.fill === 'none' && css.names.every((v) => v === 'none|rgb(255, 255, 255)'),
    JSON.stringify({ ...r, ...css }),
  )
  await s.close()
})

test('Timeline 375 px: aktiver Titel nicht abgeschnitten, kein Umbruch, Text darunter bleibt', async () => {
  for (const path of ['/', '/en/']) {
    const s = await open({ viewport: { width: 375, height: 812 } })
    await goto(s.page, path)
    const layout = () => s.page.evaluate(() => [...document.querySelectorAll('.timeline-step')].map((st) => st.querySelector('.timeline-desc').offsetTop))
    await timelineAt(s.page, -1)
    const idle = await layout()
    const problems = []
    for (let i = 0; i < 6; i++) {
      await timelineAt(s.page, i)
      const r = await s.page.evaluate((index) => {
        const step = document.querySelectorAll('.timeline-step')[index]
        const name = step.querySelector('.timeline-name')
        const rect = name.getBoundingClientRect()
        const clip = name.closest('.section').getBoundingClientRect()
        const fontSize = parseFloat(getComputedStyle(name).fontSize)
        return { active: step.getAttribute('aria-current'), right: rect.right, clipRight: Math.min(window.innerWidth, clip.right), oneLine: name.offsetHeight < fontSize * 1.8, text: name.textContent }
      }, i)
      if (r.active !== 'step') problems.push(`${i}: nicht aktiv`)
      if (r.right > r.clipRight - 1) problems.push(`${r.text}: rechts abgeschnitten (${Math.round(r.right)} > ${Math.round(r.clipRight)})`)
      if (!r.oneLine) problems.push(`${r.text}: bricht um`)
      if ((await layout()).join() !== idle.join()) problems.push(`${r.text}: Text darunter verschoben`)
    }
    expect(problems.length === 0, `${path} ${problems.join(' | ')}`)
    await s.close()
  }
})

// ── Server behaviour ─────────────────────────────────────────────────────────

// ── Guides, comparison, Zürcher Unterland, /links/ ────────────────────────────

const TEXT_PAGES = [guidePaths, ...Object.values(articlePaths), { de: '/links/', en: '/en/links/' }]

test('Dauer und SEO: keine alten Versprechen mehr (Quellen und Build)', async () => {
  const OLD = /(fertig|online) in (ca\. )?2 Wochen|in 2 Wochen online|in ca\. 2 Wochen|ready in 2 weeks|15 Arbeitstage|15 working days|lokale Optimierung für|SEO als teures Zusatzpaket/i
  const files = [path.join(ROOT, 'src'), DIST].flatMap((dir) => fs.readdirSync(dir, { recursive: true }).map((name) => path.join(dir, name))).filter((file) => /\.(html|jsx?|xml)$/.test(file))
  const hits = files.map((file) => [path.relative(ROOT, file), OLD.exec(fs.readFileSync(file, 'utf8'))?.[0]]).filter(([, hit]) => hit)
  expect(hits.length === 0, JSON.stringify(hits).slice(0, 300))
})

test('Mobile-Menü auf Seiten ohne React: öffnen, Escape, Tastatur', async () => {
  const s = await open({ viewport: { width: 375, height: 800 } })
  for (const url of ['/projekte/', '/en/maintenance/', guidePaths.de]) {
    await goto(s.page, url, { hydrated: false })
    await s.page.focus('#hamburger')
    await s.page.keyboard.press('Enter')
    let st = await menuState(s.page)
    expect(st.open && st.hOpen && st.expanded === 'true' && st.hidden === 'false' && !st.inert && st.overflow === 'hidden', `${url} offen: ${JSON.stringify(st)}`)
    await s.page.keyboard.press('Escape')
    st = await menuState(s.page)
    expect(!st.open && st.expanded === 'false' && st.hidden === 'true' && st.inert && st.overflow === '', `${url} zu: ${JSON.stringify(st)}`)
  }
  await s.close()
})

test('Ratgeber: Übersicht, Artikel, Vergleich und Unterland enden beim Konfigurator, Preise aus pricing.js (DE und EN)', async () => {
  const s = await open()
  for (const lang of ['de', 'en']) {
    await goto(s.page, guidePaths[lang], { hydrated: false })
    const listed = await s.page.evaluate(() => [...document.querySelectorAll('.art-list a')].map((a) => a.getAttribute('href')))
    expect(JSON.stringify(listed) === JSON.stringify([articlePaths.cost[lang], articlePaths.choice[lang], articlePaths.comparison[lang]]), JSON.stringify(listed))
    for (const [id, paths] of Object.entries(articlePaths)) {
      await goto(s.page, paths[lang], { hydrated: false })
      const r = await s.page.evaluate(() => ({
        h1: document.querySelectorAll('h1').length,
        cta: document.querySelector('.art > .container > :last-child .btn-primary')?.getAttribute('href'),
        prices: [...document.querySelectorAll('.art-table tbody tr')].map((tr) => tr.cells[1].textContent.replaceAll('\u00a0', ' ')),
        article: [...document.querySelectorAll('script[type="application/ld+json"]')].some((el) => JSON.parse(el.textContent)['@type'] === 'Article'),
      }))
      expect(r.h1 === 1 && r.cta === (lang === 'en' ? '/en/configurator/' : '/konfigurator/') && r.article === ['cost', 'choice'].includes(id), `${paths[lang]}: ${JSON.stringify(r)}`)
      if (['cost', 'unterland'].includes(id)) siteTypes.forEach((type, i) => expect(r.prices[i] === `${lang === 'en' ? 'from' : 'ab'} CHF ${chf(type.priceFrom)}`, `${paths[lang]}: ${r.prices[i]}`))
    }
  }
  await s.close()
})

test('Ratgeber: die Beispiele öffnen den Konfigurator mit demselben Preis', async () => {
  const s = await open()
  await goto(s.page, articlePaths.cost.de, { hydrated: false })
  const examples = await s.page.evaluate(() => [...document.querySelectorAll('.art-table a')].map((a) => ({ href: a.getAttribute('href'), price: a.closest('tr').cells[1].textContent.replaceAll('\u00a0', ' ') })))
  expect(examples.length === 3, JSON.stringify(examples))
  for (const { href, price } of examples) {
    await goto(s.page, href)
    await s.page.waitForFunction((text) => document.querySelector('main').textContent.replaceAll('\u00a0', ' ').includes(text), price, { timeout: 4000 }).catch(() => expect(false, `${href}: ${price} fehlt`))
  }
  await s.close()
})

test('Vergleich: Tabelle mit Quellen und Datum, der Baukasten-Fall steht da', async () => {
  const s = await open()
  await goto(s.page, articlePaths.comparison.de, { hydrated: false })
  const text = await s.page.evaluate(() => document.querySelector('main').textContent)
  const hrefs = await s.page.evaluate(() => [...document.querySelectorAll('.art-links a')].map((a) => a.href))
  expect(text.includes(`CHF ${builders.jimdo.from} bis ${builders.jimdo.to} pro Monat`) && /Stand \d+\. \S+ 20\d\d/.test(text) && text.includes('Wann ein Baukasten reicht'), text.slice(0, 200))
  expect(builders.sources.every((source) => hrefs.includes(source.href)), hrefs.join(' '))
  await s.close()
})

test('Neue Seiten: 375 px und 1440 px ohne seitliches Scrollen, ohne Adresse und Embrach', async () => {
  const problems = []
  for (const width of [375, 1440]) {
    const s = await open({ viewport: { width, height: 800 } })
    for (const url of TEXT_PAGES.flatMap((paths) => [paths.de, paths.en])) {
      await goto(s.page, url, { hydrated: false })
      const r = await s.page.evaluate(() => ({ over: [...document.querySelectorAll('main *')].filter((el) => el.getBoundingClientRect().right > innerWidth + 1).length, scroll: document.documentElement.scrollWidth - innerWidth, street: /Hardhofstrasse|Embrach/.test(document.documentElement.outerHTML) }))
      if (r.over || r.scroll > 0 || r.street) problems.push(`${width} ${url}: ${JSON.stringify(r)}`)
    }
    await s.close()
  }
  expect(problems.length === 0, problems.join(' | '))
})

test('/links/: noindex, nicht in der Sitemap, dieselben Kontakt-Links wie der Kontaktbereich', async () => {
  const s = await open({ viewport: { width: 375, height: 800 } })
  await goto(s.page, '/')
  const fromContact = await s.page.evaluate(() => [...document.querySelectorAll('.contact-info a')].map((a) => a.getAttribute('href')))
  for (const url of ['/links/', '/en/links/']) {
    await goto(s.page, url, { hydrated: false })
    const r = await s.page.evaluate(() => ({ robots: document.querySelector('meta[name="robots"]').content, hrefs: [...document.querySelectorAll('.links a')].map((a) => a.getAttribute('href')), low: [...document.querySelectorAll('.links ul a')].filter((a) => a.getBoundingClientRect().height < 44).length }))
    expect(r.robots === 'noindex' && r.low === 0 && fromContact.length === 5 && fromContact.every((href) => r.hrefs.includes(href)), JSON.stringify(r))
    const own = r.hrefs.filter((href) => href.startsWith('/'))
    for (const href of own) expect((await s.page.request.get(base + href)).status() === 200, href)
  }
  expect(!fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8').includes('/links/'), 'steht in der Sitemap')
  await s.close()
})

test('Seitenwechsel: weich per View Transition, bei reduced motion ohne', async () => {
  for (const [reducedMotion, expected] of [['no-preference', true], ['reduce', false]]) {
    const s = await open({ reducedMotion })
    await s.page.addInitScript(() => addEventListener('pagereveal', (e) => (window.__transition = Boolean(e.viewTransition))))
    for (const [from, selector] of [['/projekte/', 'a.nav-logo'], [guidePaths.de, '.footer-links a'], ['/webdesign-zuerich.html', '.breadcrumb a']]) {
      await goto(s.page, from, { hydrated: false })
      await Promise.all([s.page.waitForURL((url) => url.pathname !== from), s.page.click(selector)])
      await s.page.waitForLoadState('load')
      const seen = await s.page.evaluate(() => window.__transition)
      expect(seen === expected, `${reducedMotion}, ab ${from}: ${seen}`)
    }
    await s.close()
  }
})

test('404: unbekannter Pfad liefert Status 404 mit 404.html', async () => {
  const s = await open()
  const response = await s.page.goto(base + '/gibt-es-nicht')
  const h1 = await s.page.evaluate(() => document.querySelector('h1')?.textContent)
  expect(response.status() === 404 && h1 === 'Seite nicht gefunden', `${response.status()} / ${h1}`)
  await s.close()
})

test('Konsole: keine Fehler oder Warnungen auf allen Seiten', async () => {
  const problems = []
  for (const page of pagesToTest()) {
    const s = await open()
    await s.page.goto(base + page.path, { waitUntil: 'networkidle' }).catch(() => {})
    if (page.js) await s.page.waitForFunction(() => window.__VITE_REACT_SSG_CONTEXT__, null, { timeout: 15000 }).catch(() => s.messages.push('[test] nicht hydriert'))
    await s.page.waitForTimeout(400)
    if (s.messages.length) problems.push(`${page.path}: ${s.messages.join(' | ')}`)
    await s.close()
  }
  expect(problems.length === 0, problems.join(' || ').slice(0, 400))
})

test('Handy: keine Seite ist breiter als 320 oder 375 px', async () => {
  const wide = []
  for (const width of [320, 375]) {
    const s = await open({ viewport: { width, height: 812 } })
    for (const page of pagesToTest()) {
      await goto(s.page, page.path, { hydrated: false })
      const over = await s.page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
      if (over > 0) wide.push(`${page.path} ${width}: +${over}`)
    }
    await s.close()
  }
  expect(wide.length === 0, wide.join(' | '))
})

// ── Runner ───────────────────────────────────────────────────────────────────

const selected = tests.filter((t) => !flags.only || t.name.includes(flags.only))
const rows = []
let failed = 0
for (const t of selected) {
  const started = Date.now()
  try {
    await t.fn()
    rows.push(['PASS', t.name, `${((Date.now() - started) / 1000).toFixed(1)} s`, ''])
  } catch (error) {
    failed++
    rows.push(['FAIL', t.name, `${((Date.now() - started) / 1000).toFixed(1)} s`, error.message.replace(/\s+/g, ' ').slice(0, 200)])
  }
  for (const context of openContexts) await context.close().catch(() => {})
  openContexts.clear()
}

await browser.close()
await close()
printTable(['', 'Test', 'Dauer', 'Details'], rows)
console.log(`\n${selected.length - failed} von ${selected.length} Tests bestanden`)
if (failed) process.exit(1)
