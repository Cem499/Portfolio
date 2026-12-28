// Text pages: the guide articles, the builder comparison and the page for the Zürcher
// Unterland. All of them are rendered by src/pages/Artikel.jsx, the overview by Ratgeber.jsx.
//
// guide     listed on /ratgeber/ and marked up as Article
// texts     per language; `blocks` in display order, each with an optional `h` (heading) and
//           p, ul, ol, table ({ head, rows, caption }), links. A table cell or list item is a
//           string or { text, href }.
//
// Own prices and weeks always come from pricing.js and maintenance.js, figures of other
// providers from builders.js. No market figures, there is no source for them.
import { konfigurator as de } from '../i18n/de.js'
import { konfigurator as en } from '../i18n/en.js'
import { articlePaths } from './articlePaths.js'
import { builders } from './builders.js'
import { toQuery } from './configuration.js'
import { contact } from './contact.js'
import { plans } from './maintenance.js'
import { configuratorPath, maintenancePath } from './navigation.js'
import { DEFAULTS, chf, entryPrice, estimate, featurePrice, features, pageTiers, siteTypes, weeksRange } from './pricing.js'
import { listPaths, projectPaths } from './projects.js'

const WORDS = {
  de: { k: de, from: 'ab', to: 'bis', weeks: 'Wochen', week: 'Woche', onRequest: 'nach Gespräch', per: 'pro Sprache', open: 'Im Konfigurator öffnen' },
  en: { k: en, from: 'from', to: 'to', weeks: 'weeks', week: 'week', onRequest: 'after a conversation', per: 'per language', open: 'Open in the configurator' },
}

const careFrom = chf(Math.min(...plans.map((plan) => plan.monthly)))

export const formatDate = (iso, lang) => new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === 'en' ? 'en-GB' : 'de-CH', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

function typeRows(lang) {
  const { k, from, to, weeks, onRequest } = WORDS[lang]
  return siteTypes.map((type) => [k.siteTypes[type.id].name, `${from}\u00a0CHF\u00a0${chf(type.priceFrom)}`, type.weeks ? `${weeksRange(type.id, to)}\u00a0${weeks}` : onRequest, k.siteTypes[type.id].desc])
}

function extraRows(lang) {
  const { k, from, weeks, week, onRequest, per } = WORDS[lang]
  const time = (n) => (n ? `+ ${n} ${n === 1 ? week : weeks}` : '–')
  const price = (item) => (item.onRequest ? onRequest : `${from}\u00a0CHF\u00a0${chf(item.priceFrom)}${item.perLanguage ? ` ${per}` : ''}`)
  return [
    ...pageTiers.filter((tier) => tier.priceFrom !== 0).map((tier) => [k.pageTiers[tier.id].name, price(tier), tier.onRequest ? onRequest : time(tier.weeks)]),
    ...features.map((f) => [k.features[f.id].name, price(f), f.onRequest ? onRequest : time(f.weeks.max)]),
  ]
}

// Worked examples, calculated by the configurator itself.
const EXAMPLES = [
  { siteType: 'landingpage', pages: 'single', features: [] },
  { siteType: 'business', pages: 'upTo5', features: ['cms', 'seo'] },
  { siteType: 'business', pages: 'upTo10', features: ['multilingual', 'booking'] },
]

function exampleRows(lang) {
  const { k, from, to, weeks, open } = WORDS[lang]
  return EXAMPLES.map((choice) => {
    const state = { ...DEFAULTS, ...choice }
    const result = estimate(state)
    const parts = [k.siteTypes[state.siteType].name, state.pages === 'single' ? null : k.pageTiers[state.pages].name, ...state.features.map((id) => k.features[id].name)]
    return [parts.filter(Boolean).join(' + '), `${from}\u00a0CHF\u00a0${chf(result.priceFrom)}`, `${result.weeks.min} ${to} ${result.weeks.max}\u00a0${weeks}`, { text: open, href: configuratorPath(lang) + toQuery(state, lang) }]
  })
}

const sourceLinks = (labels) => builders.sources.map((source) => ({ text: `${source.name}: ${labels[source.topic]}`, href: source.href }))

export const articles = [
  {
    id: 'cost',
    guide: true,
    paths: articlePaths.cost,
    published: '2026-12-28',
    de: {
      metaTitle: 'Was kostet eine Website in der Schweiz? | Sin Digital',
      title: 'Was kostet eine Website in der Schweiz?',
      teaser: 'Einstiegspreise, Aufpreise und drei durchgerechnete Beispiele.',
      lead: `Das hängt vom Umfang ab. Bei Sin Digital beginnt eine Landingpage bei CHF ${entryPrice('landingpage')} und eine Firmenwebsite mit bis zu 5 Seiten bei CHF ${entryPrice('business')}. Was andere verlangen, steht hier nicht: Dafür haben wir keine Quelle, die wir zeigen könnten.`,
      blocks: [
        {
          h: 'Der Einstiegspreis hängt von der Art der Website ab',
          table: { caption: 'Einstiegspreise und Dauer', head: ['Art', 'Preis', 'Dauer', 'Wofür'], rows: typeRows('de') },
          p: ['Alle Preise sind Einstiegspreise. Den Festpreis erhalten Sie mit dem Angebot.'],
        },
        {
          h: 'Was den Preis erhöht',
          p: ['Mehr Seiten und zusätzliche Funktionen kosten Arbeit. Die Beträge kommen zum Einstiegspreis dazu.'],
          table: { caption: 'Aufpreise', head: ['Zusatz', 'Aufpreis', 'Mehr Zeit'], rows: extraRows('de') },
        },
        {
          h: 'Drei Beispiele',
          table: { caption: 'Drei Beispiele', head: ['Website', 'Preis', 'Dauer', 'Selbst anpassen'], rows: exampleRows('de') },
        },
        {
          h: 'Was nicht im Projektpreis steckt',
          ul: [
            'Leistungen von Drittanbietern, zum Beispiel Domain, Plugins oder Schnittstellen. Sie stehen im Angebot separat.',
            `Hosting und Wartung. Beides ist optional, ab CHF ${careFrom} pro Monat. Ohne Wartungspaket kümmern Sie sich selbst um Hosting, Updates und Backups.`,
            'Weitere Änderungen nach der Lieferung. Ein Änderungswunsch ist inklusive, weitere rechnen wir nach Stunden ab.',
          ],
          links: [{ text: 'Wartungspläne', href: maintenancePath('de') }, { text: 'AGB', href: '/agb.html' }],
        },
        {
          h: 'Fünf Fragen an jedes Angebot',
          p: ['Zwei Preise lassen sich nur vergleichen, wenn dasselbe drinsteckt. Fragen Sie deshalb bei jedem Anbieter, auch bei uns:'],
          ol: [
            'Welche Seiten, Sprachen und Funktionen sind im Preis enthalten?',
            'Ist es ein Festpreis, und steht eine Frist im Angebot?',
            'Was kostet der Betrieb pro Monat, und ist er freiwillig?',
            'Wem gehört die Website nach der Bezahlung?',
            'Was kosten Änderungen nach der Lieferung?',
          ],
        },
      ],
      cta: { title: 'Was kostet Ihre Website?', text: 'Im Konfigurator wählen Sie Umfang und Funktionen und sehen den Preis sofort.', button: 'Preis berechnen' },
    },
    en: {
      metaTitle: 'How much does a website cost in Switzerland? | Sin Digital',
      title: 'How much does a website cost in Switzerland?',
      teaser: 'Entry prices, surcharges and three worked examples.',
      lead: `It depends on the scope. At Sin Digital, a landing page starts at CHF ${entryPrice('landingpage')} and a business website with up to 5 pages at CHF ${entryPrice('business')}. You will not find what others charge here: we have no source for it that we could show you.`,
      blocks: [
        {
          h: 'The entry price depends on the type of website',
          table: { caption: 'Entry prices and duration', head: ['Type', 'Price', 'Duration', 'Good for'], rows: typeRows('en') },
          p: ['All prices are entry prices. You receive the fixed price with the offer.'],
        },
        {
          h: 'What raises the price',
          p: ['More pages and extra features take work. The amounts are added to the entry price.'],
          table: { caption: 'Surcharges', head: ['Extra', 'Surcharge', 'Extra time'], rows: extraRows('en') },
        },
        {
          h: 'Three examples',
          table: { caption: 'Three examples', head: ['Website', 'Price', 'Duration', 'Adjust it yourself'], rows: exampleRows('en') },
        },
        {
          h: 'What the project price does not include',
          ul: [
            'Third-party services such as the domain, plugins or APIs. The offer lists them separately.',
            `Hosting and maintenance. Both are optional, from CHF ${careFrom} per month. Without a maintenance plan you take care of hosting, updates and backups yourself.`,
            'Further changes after delivery. One change request is included, more are billed by the hour.',
          ],
          links: [{ text: 'Maintenance plans', href: maintenancePath('en') }, { text: 'Terms', href: '/agb.html' }],
        },
        {
          h: 'Five questions for every offer',
          p: ['Two prices can only be compared if they cover the same things. So ask every provider, including us:'],
          ol: [
            'Which pages, languages and features does the price include?',
            'Is it a fixed price, and does the offer state a deadline?',
            'What does running the site cost per month, and is that optional?',
            'Who owns the website once it is paid for?',
            'What do changes after delivery cost?',
          ],
        },
      ],
      cta: { title: 'What does your website cost?', text: 'Choose scope and features in the configurator and see the price right away.', button: 'Calculate the price' },
    },
  },
  {
    id: 'choice',
    guide: true,
    paths: articlePaths.choice,
    published: '2026-12-28',
    de: {
      metaTitle: 'Baukasten oder Agentur: Was passt zu Ihnen? | Sin Digital',
      title: 'Baukasten oder Agentur?',
      teaser: 'Wann Sie keine Agentur brauchen, und wann sie sich lohnt.',
      lead: 'Beides kann richtig sein. Wir bauen Websites ohne Baukasten und verdienen daran, sind hier also nicht neutral. Darum steht zuerst, wann Sie uns nicht brauchen.',
      blocks: [
        {
          h: 'Ein Baukasten reicht, wenn',
          ul: [
            'Sie eine Idee ausprobieren und noch nicht wissen, ob daraus etwas wird.',
            'wenige einfache Seiten genügen, zum Beispiel Angebot, Öffnungszeiten und Kontakt.',
            'Sie Texte, Bilder und Aufbau gerne selbst machen und die Zeit dafür haben.',
            'eine Vorlage für Sie gut genug aussieht.',
          ],
        },
        {
          h: 'Eine Agentur lohnt sich, wenn',
          ul: [
            'die Website Anfragen bringen soll und Sie die Zeit lieber in Ihr Geschäft stecken.',
            'das Design zu Ihrer Marke passen soll statt zu einer Vorlage.',
            'Sie Funktionen brauchen, die es nicht fertig gibt, zum Beispiel ein Portal mit eigener Logik.',
            'Ihnen die Website gehören soll, samt Code, und Sie den Hoster frei wählen möchten.',
          ],
        },
        {
          h: 'Was beim Baukasten oft vergessen geht',
          p: [
            'Der Monatspreis ist nicht der ganze Aufwand. Struktur, Texte, Bilder und Datenschutz bleiben bei Ihnen, und Sie zahlen, solange die Website online ist.',
            'Prüfen Sie auch den Umzug, bevor Sie anfangen. Eine Website von Wix läuft laut Wix nur auf deren Servern. Wer später wechselt, baut neu.',
          ],
          links: [{ text: 'Wix, Jimdo und individuelle Website im Vergleich', href: articlePaths.comparison.de }],
        },
        {
          h: 'Was bei der Agentur oft vergessen geht',
          p: ['Auch mit einer Agentur haben Sie Arbeit: Sie liefern Inhalte, geben Rückmeldung und entscheiden. Kommt das spät, dauert das Projekt länger. Und der Einstieg kostet mehr als ein Baukasten.'],
          links: [{ text: 'Was kostet eine Website in der Schweiz?', href: articlePaths.cost.de }],
        },
        {
          h: 'So entscheiden Sie',
          ol: [
            'Was soll die Website in einem Jahr leisten? Schreiben Sie es in einem Satz auf.',
            'Wie viele Abende können Sie selbst investieren, jetzt und danach?',
            'Gibt es eine Funktion, ohne die es nicht geht? Prüfen Sie, ob der Baukasten sie hat.',
            'Rechnen Sie die Kosten auf drei Jahre, nicht auf den ersten Monat.',
          ],
        },
      ],
      cta: { title: 'Noch unsicher?', text: 'Im Konfigurator schlagen Ihnen drei Fragen die passende Art von Website vor, samt Preis.', button: 'Zum Konfigurator' },
    },
    en: {
      metaTitle: 'Website builder or agency: which one fits you? | Sin Digital',
      title: 'Website builder or agency?',
      teaser: 'When you do not need an agency, and when one is worth it.',
      lead: 'Either can be right. We build websites without a site builder and earn money with it, so we are not neutral here. That is why we start with the cases where you do not need us.',
      blocks: [
        {
          h: 'A website builder is enough if',
          ul: [
            'you are trying out an idea and do not know yet whether it will work.',
            'a few simple pages will do, for example your offer, opening hours and contact.',
            'you enjoy doing texts, images and layout yourself and have the time.',
            'a template looks good enough for you.',
          ],
        },
        {
          h: 'An agency is worth it if',
          ul: [
            'the website should bring in enquiries and you would rather spend the time on your business.',
            'the design should fit your brand, not a template.',
            'you need features that do not come ready-made, for example a portal with its own logic.',
            'you want to own the website including its code, and choose the host freely.',
          ],
        },
        {
          h: 'What people forget about website builders',
          p: [
            'The monthly price is not the whole effort. Structure, texts, images and privacy stay with you, and you pay for as long as the website is online.',
            'Check how you could move away before you start. According to Wix, a Wix website only runs on their servers. If you switch later, you build it again.',
          ],
          links: [{ text: 'Wix, Jimdo and a custom website compared', href: articlePaths.comparison.en }],
        },
        {
          h: 'What people forget about agencies',
          p: ['With an agency you have work to do as well: you supply content, give feedback and make decisions. If that comes late, the project takes longer. And the start costs more than a website builder.'],
          links: [{ text: 'How much does a website cost in Switzerland?', href: articlePaths.cost.en }],
        },
        {
          h: 'How to decide',
          ol: [
            'What should the website achieve in a year? Write it down in one sentence.',
            'How many evenings can you put in yourself, now and later?',
            'Is there a feature you cannot do without? Check whether the builder has it.',
            'Add up the costs over three years, not the first month.',
          ],
        },
      ],
      cta: { title: 'Still unsure?', text: 'In the configurator, three questions suggest the right type of website, including the price.', button: 'To the configurator' },
    },
  },
  {
    id: 'comparison',
    paths: articlePaths.comparison,
    de: {
      metaTitle: 'Wix, Jimdo oder individuelle Website: der Vergleich | Sin Digital',
      title: 'Baukasten und individuelle Website im Vergleich',
      teaser: 'Wix, Jimdo und eine individuelle Website in einer Tabelle.',
      lead: `Wix und Jimdo kosten zum Start weniger, dafür bauen Sie selbst. Eine individuelle Website kostet einmalig mehr, dafür gehört sie Ihnen. Die Angaben zu Wix und Jimdo stammen von deren eigenen Seiten, Stand ${formatDate(builders.checked, 'de')}.`,
      blocks: [
        {
          h: 'Preis, Betrieb und Umzug',
          table: {
            caption: 'Wix, Jimdo und individuelle Website',
            head: ['', 'Wix', 'Jimdo', 'Sin Digital'],
            rows: [
              ['Preis', 'Gratis-Plan, dazu bezahlte Pläne. Die Preise hängen vom Standort ab, bitte bei Wix nachsehen.', `Gratis-Plan, dazu bezahlte Pläne von CHF ${builders.jimdo.from} bis ${builders.jimdo.to} pro Monat, inkl. MwSt., bei 12 Monaten Laufzeit im Voraus.`, `Einmalig ab CHF ${entryPrice('landingpage')}, Firmenwebsite ab CHF ${entryPrice('business')}.`],
              ['Hosting', 'Inbegriffen.', 'Inbegriffen.', `Freie Wahl. Bei uns optional ab CHF ${careFrom} pro Monat, mit Updates und Backups.`],
              ['Gratis-Plan', 'Mit Wix-Adresse und Wix-Branding.', 'Mit Jimdo-Subdomain und Jimdo-Branding, bis 5 Seiten.', 'Gibt es nicht.'],
              ['Wer baut', 'Sie selbst im Editor.', 'Sie selbst im Editor.', 'Wir. Sie liefern Inhalte und geben Rückmeldung.'],
              ['Änderungen', 'Jederzeit selbst.', 'Jederzeit selbst.', `Eine nach der Lieferung ist inklusive. Selbst bearbeiten geht mit Redaktionssystem, ab CHF ${featurePrice('cms')}.`],
              ['Umzug', 'Die Website läuft nur auf den Servern von Wix. Die Domain kann bei einem anderen Anbieter liegen.', 'Die Domain können Sie mitnehmen. Zum Export der Website haben wir keine offizielle Angabe gefunden.', 'Nach vollständiger Bezahlung gehört die Website Ihnen, samt Code.'],
            ],
          },
        },
        {
          h: 'Wann ein Baukasten reicht',
          p: ['Sie brauchen eine einfache Seite, möchten sie selbst bauen und haben Zeit dafür. Dann nehmen Sie den Baukasten. Für ein Hobby, einen Anlass oder eine erste Idee würden wir Ihnen nichts anderes raten.'],
        },
        {
          h: 'Wann eine individuelle Website besser passt',
          p: ['Die Website soll Anfragen bringen, zu Ihrer Marke passen oder etwas können, das der Baukasten nicht anbietet. Oder Sie möchten sie später ohne Neubau zu einem anderen Hoster mitnehmen.'],
          links: [{ text: 'Baukasten oder Agentur: die Entscheidungshilfe', href: articlePaths.choice.de }, { text: 'Projekte ansehen', href: listPaths.de }],
        },
        {
          h: 'Quellen',
          p: ['Preise und Bedingungen können sich ändern. Es gilt, was der Anbieter auf seiner Seite nennt.'],
          links: sourceLinks({ plans: 'Pläne und Preise', move: 'Umzug und Export' }),
        },
      ],
      cta: { title: 'Rechnen Sie nach', text: 'Stellen Sie Ihre Website zusammen und vergleichen Sie den Preis mit dem Baukasten.', button: 'Preis berechnen' },
    },
    en: {
      metaTitle: 'Wix, Jimdo or a custom website: the comparison | Sin Digital',
      title: 'Website builder and custom website compared',
      teaser: 'Wix, Jimdo and a custom website in one table.',
      lead: `Wix and Jimdo cost less to start with, but you build the site yourself. A custom website costs more once, but it belongs to you. The facts about Wix and Jimdo come from their own pages, as of ${formatDate(builders.checked, 'en')}.`,
      blocks: [
        {
          h: 'Price, hosting and moving',
          table: {
            caption: 'Wix, Jimdo and a custom website',
            head: ['', 'Wix', 'Jimdo', 'Sin Digital'],
            rows: [
              ['Price', 'Free plan, plus paid plans. Prices depend on your location, please check with Wix.', `Free plan, plus paid plans from CHF ${builders.jimdo.from} to ${builders.jimdo.to} per month incl. VAT, on a 12-month term paid in advance.`, `One-time from CHF ${entryPrice('landingpage')}, business website from CHF ${entryPrice('business')}.`],
              ['Hosting', 'Included.', 'Included.', `Your choice. With us optional from CHF ${careFrom} per month, including updates and backups.`],
              ['Free plan', 'With a Wix address and Wix branding.', 'With a Jimdo subdomain and Jimdo branding, up to 5 pages.', 'None.'],
              ['Who builds', 'You, in the editor.', 'You, in the editor.', 'We do. You supply content and give feedback.'],
              ['Changes', 'By yourself at any time.', 'By yourself at any time.', `One after delivery is included. To edit it yourself, add content management from CHF ${featurePrice('cms')}.`],
              ['Moving', 'The website only runs on Wix servers. The domain can be with another provider.', 'You can take the domain with you. We found no official statement on exporting the website.', 'Once fully paid, the website belongs to you, including its code.'],
            ],
          },
        },
        {
          h: 'When a website builder is enough',
          p: ['You need a simple site, want to build it yourself and have the time. Then use the builder. For a hobby, an event or a first idea, we would not advise anything else.'],
        },
        {
          h: 'When a custom website fits better',
          p: ['The website should bring in enquiries, fit your brand or do something the builder does not offer. Or you want to take it to another host later without rebuilding it.'],
          links: [{ text: 'Website builder or agency: how to decide', href: articlePaths.choice.en }, { text: 'See our projects', href: listPaths.en }],
        },
        {
          h: 'Sources',
          p: ['Prices and terms can change. What the provider states on its own page applies.'],
          links: sourceLinks({ plans: 'plans and prices', move: 'moving and export' }),
        },
      ],
      cta: { title: 'Do the maths', text: 'Put your website together and compare the price with the builder.', button: 'Calculate the price' },
    },
  },
  {
    id: 'unterland',
    paths: articlePaths.unterland,
    de: {
      metaTitle: 'Webdesign im Zürcher Unterland: Bülach, Embrach | Sin Digital',
      title: 'Webdesign im Zürcher Unterland',
      lead: `Sin Digital hat seinen Sitz in Embrach. Wir bauen Websites für Betriebe in Bülach, Embrach und Umgebung, ab CHF ${entryPrice('landingpage')}. Sie sprechen direkt mit der Person, die Ihre Seite baut.`,
      blocks: [
        {
          h: 'Kurze Wege',
          p: ['Das Erstgespräch führen wir auf Wunsch persönlich, am Telefon geht es auch. Danach erhalten Sie ein schriftliches Angebot mit Umfang, Preis und Zeitplan. Erst wenn alles für Sie stimmt, starten wir.'],
          links: [{ text: contact.phone.text, href: contact.phone.href }, { text: contact.email.text, href: contact.email.href }],
        },
        {
          h: 'Was eine Website kostet',
          table: { caption: 'Einstiegspreise und Dauer', head: ['Art', 'Preis', 'Dauer', 'Wofür'], rows: typeRows('de') },
          p: ['Den Festpreis erhalten Sie mit dem Angebot. Hosting und Wartung sind optional.'],
          links: [{ text: 'Alle Aufpreise und drei Beispiele', href: articlePaths.cost.de }],
        },
        {
          h: 'In der Region gefunden werden',
          p: [`Technisches SEO steckt in jeder Website. Sollen Kundinnen und Kunden aus der Umgebung Sie über Google finden, gibt es den SEO-Start ab CHF ${featurePrice('seo')}: Keyword-Recherche, lokale Optimierung und Google Business. Einen Platz auf der ersten Seite verspricht Ihnen niemand seriös, wir auch nicht.`],
        },
        {
          h: 'Arbeiten, die Sie anschauen können',
          p: ['Diese Betriebe liegen nicht im Unterland, sondern in Urdorf und Zürich. Sie zeigen aber, wie wir für lokale Betriebe arbeiten.'],
          links: [{ text: 'RH Haustechnik, Urdorf', href: projectPaths.de('rh-haustechnik') }, { text: 'Coiffeur Zürich, Seefeld', href: projectPaths.de('coiffeur-zuerich') }, { text: 'Alle Projekte', href: listPaths.de }],
        },
      ],
      cta: { title: 'Ihr Betrieb im Unterland', text: 'Stellen Sie Ihre Website im Konfigurator zusammen, oder schreiben Sie uns.', button: 'Preis berechnen' },
    },
    en: {
      metaTitle: 'Web design in the Zürcher Unterland: Bülach, Embrach | Sin Digital',
      title: 'Web design in the Zürcher Unterland',
      lead: `Sin Digital is based in Embrach. We build websites for businesses in Bülach, Embrach and the surrounding area, from CHF ${entryPrice('landingpage')}. You talk directly to the person who builds your site.`,
      blocks: [
        {
          h: 'Close by',
          p: ['We can hold the first conversation in person, or on the phone if you prefer. You then receive a written offer with scope, price and schedule. We only start once everything is right for you.'],
          links: [{ text: contact.phone.text, href: contact.phone.href }, { text: contact.email.text, href: contact.email.href }],
        },
        {
          h: 'What a website costs',
          table: { caption: 'Entry prices and duration', head: ['Type', 'Price', 'Duration', 'Good for'], rows: typeRows('en') },
          p: ['You receive the fixed price with the offer. Hosting and maintenance are optional.'],
          links: [{ text: 'All surcharges and three examples', href: articlePaths.cost.en }],
        },
        {
          h: 'Being found in the region',
          p: [`Every website comes with technical SEO. If customers nearby should find you on Google, there is the SEO starter from CHF ${featurePrice('seo')}: keyword research, local optimisation and Google Business. Nobody can seriously promise you a spot on the first page, and neither do we.`],
        },
        {
          h: 'Work you can look at',
          p: ['These businesses are not in the Unterland but in Urdorf and Zurich. They do show how we work for local businesses.'],
          links: [{ text: 'RH Haustechnik, Urdorf', href: projectPaths.en('rh-haustechnik') }, { text: 'Coiffeur Zürich, Seefeld', href: projectPaths.en('coiffeur-zuerich') }, { text: 'All projects', href: listPaths.en }],
        },
      ],
      cta: { title: 'Your business in the Unterland', text: 'Put your website together in the configurator, or write to us.', button: 'Calculate the price' },
    },
  },
]

export const articleById = (id) => articles.find((article) => article.id === id)
