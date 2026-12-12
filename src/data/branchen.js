// Industry pages ("Website für …"): one page per kind of client, each built around one
// real project as proof. German only for now.
//
// slug      URL: /<slug>/
// project   slug in projects.js, shown as the proof (slider or cover, tour images)
// siteType  id in pricing.js: entry price, included pages and weeks in the price box
// needs     what such a site has to do; `section` is the id of a project section whose
//           screenshot illustrates the point

export const branchen = [
  {
    slug: 'website-fuer-handwerker',
    project: 'rh-haustechnik',
    siteType: 'business',
    meta: {
      title: 'Website für Handwerker in Zürich | ab CHF 2’490 | Sin Digital',
      description: 'Websites für Handwerksbetriebe im Raum Zürich: Notfallnummer, Leistungen, Referenzen und ein Anfrageformular, das vollständige Anfragen liefert. Mit echtem Beispiel.',
    },
    breadcrumb: 'Website für Handwerker',
    label: 'Für Handwerksbetriebe',
    title1: 'WEBSITES FÜR',
    title2: 'HANDWERKER.',
    intro: 'Sanitär, Heizung, Elektro, Maler oder Schreiner: Ihre Kunden suchen Sie am Handy, oft wenn es eilt. Ihre Website muss in Sekunden zeigen, was Sie machen, und die Anfrage einfach machen.',
    needsTitle: 'Was Ihre Website können muss',
    needsIntro: 'Vier Dinge, die bei einem Handwerksbetrieb den Unterschied machen. Die Bilder stammen aus einem echten Projekt.',
    needs: [
      { section: 'notfall', title: 'Im Notfall sofort erreichbar', text: 'Die Notfallnummer steht gross auf der Seite und lässt sich am Handy direkt antippen.' },
      { section: 'anfrage', title: 'Anfragen mit allen Angaben', text: 'Das Formular fragt Leistung, Objekt, Ort und Wunschtermin ab. Sie sparen sich die Rückfragen.' },
      { section: 'leistungen', title: 'Leistungen klar erklärt', text: 'Jede Leistung hat ihre eigene Seite mit Bild und Beschreibung. Das hilft auch bei Google.' },
      { section: 'referenzen', title: 'Arbeiten, die überzeugen', text: 'Abgeschlossene Projekte mit Fotos, filterbar nach Kategorie.' },
    ],
    proofLabel: 'Echtes Beispiel',
    proofTitle: 'So sah es vorher aus. So sieht es heute aus.',
    proofLink: 'Ganze Case Study lesen',
    priceTitle: 'Was kostet das?',
    priceText: 'Die meisten Handwerksbetriebe brauchen eine Firmenwebsite mit mehreren Unterseiten. Im Konfigurator sehen Sie in zwei Minuten Ihren Einstiegspreis und erhalten danach ein kostenloses Angebot zum Fixpreis.',
    priceCta: 'Preis berechnen',
    contactCta: 'Kontakt aufnehmen',
  },
]

export const branchePath = (slug) => `/${slug}/`
export const brancheBySlug = (slug) => branchen.find((branche) => branche.slug === slug)
