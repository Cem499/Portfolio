// Texte (Deutsch). `shared` gilt für alle Seiten, die anderen Exporte je für eine Seite.
// Startseiten-Texte 1:1 aus den data-de-Attributen von Portfolio/index.html übernommen.

import { weeksRange } from '../data/pricing.js'

export const shared = {
  "skipLink": "Zum Inhalt springen",
  "nav": {
    "team": "Team",
    "services": "Leistungen",
    "faq": "FAQ",
    "contact": "Kontakt",
    "configurator": "Konfigurator",
    "projects": "Projekte",
    "maintenance": "Wartung"
  },
  "footer": {
    "copyright": "© 2026 Sin Digital, Digitalagentur & Webdesign Zürich. Alle Rechte vorbehalten.",
    "imprint": "Impressum",
    "privacy": "Datenschutz",
    "terms": "AGB",
    "websiteCheck": "Website-Check",
    "guides": "Ratgeber"
  },
  "pendingSubmitHint": "Einen Moment bitte, das Formular wird vorbereitet …",
  "mobileBar": {
    "label": "Schnellzugriff",
    "request": "Projekt anfragen"
  },
  "contactForm": {
    "nameLabel": "Name *",
    "emailLabel": "E-Mail *",
    "subjectLabel": "Betreff",
    "messageLabel": "Nachricht *",
    "namePlaceholder": "Ihr vollständiger Name",
    "subjectPlaceholder": "Worum geht es?",
    "messagePlaceholder": "Erzählen Sie uns von Ihrem Projekt...",
    "privacyBefore": "Ich habe die ",
    "privacyLink": "Datenschutzerklärung",
    "privacyAfter": " gelesen und bin damit einverstanden. *",
    "submit": "Nachricht senden",
    "promises": {
      "label": "Darauf können Sie sich verlassen",
      "link": "AGB",
      "items": {
        "price": "Den Festpreis erhalten Sie mit dem Angebot.",
        "ownership": "Nach vollständiger Bezahlung gehört die Website Ihnen.",
        "care": "Hosting und Wartung sind optional."
      }
    },
    "prefill": {
      "subject": "Anfrage Paket {name}",
      "message": "Guten Tag\nIch interessiere mich für das Partner-Paket, Hosting und Wartung ab CHF {price} pro Monat.\nKurz zu meiner Website:\n"
    }
  },
  "care": {
    "plans": {
      "basis": {
        "name": "Basis",
        "summary": "Hosting, Sicherheitsupdates, wöchentliche Backups, kleine Änderungen bis 15 Min./Monat, Support in max. 3 Werktagen."
      },
      "business": {
        "name": "Business",
        "summary": "Alles aus Basis plus tägliche Backups, Performance-Überwachung, kleine Änderungen bis 30 Min./Monat und Support in max. 2 Werktagen."
      },
      "premium": {
        "name": "Premium",
        "summary": "Alles aus Business plus bis zu 1 Std. Änderungen/Monat, erweitertes Monitoring und priorisierter Support in max. 1 Werktag."
      }
    }
  }
}

export const home = {
  "meta": {
    "title": "Digitalagentur Zürich | Webdesign & Webentwicklung für KMU | Sin Digital",
    "description": `Sin Digital, Ihre Digitalagentur in Zürich. Webdesign, Webentwicklung & SEO für KMU ab CHF 990. ✓ Landingpage in ${weeksRange('landingpage')} Wochen ✓ Hosting und Wartung optional ab CHF 39 / Monat ✓ Jetzt kostenlos anfragen!`,
    "ogTitle": "Digitalagentur Zürich | Webdesign & Webentwicklung | Sin Digital",
    "ogDescription": `Sin Digital, Ihre Digitalagentur in Zürich. Professionelle Websites ab CHF 990. ✓ Landingpage in ${weeksRange('landingpage')} Wochen ✓ Technisches SEO inklusive. Webagentur für KMU, Startups & Firmen.`,
    "twitterTitle": "Digitalagentur Zürich | Webdesign & Webentwicklung | Sin Digital",
    "twitterDescription": `Sin Digital, Digitalagentur & Webagentur Zürich. Professionelle Websites ab CHF 990. Landingpage in ${weeksRange('landingpage')} Wochen. Jetzt anfragen!`
  },
  "hero": {
    "eyebrow": "Sin Digital, Webagentur in Zürich",
    "title": ["We", "create", "future"],
    "cta": "Projekt starten",
    "text": "Sin Digital plant, gestaltet und programmiert Websites für KMU, Handwerker, Vereine und neue Marken. Ohne Baukasten, und Sie sprechen direkt mit der Person, die Ihre Seite baut.",
    "trust": [
      "Websites ab CHF {price}",
      "Festpreis-Angebot innert 24 Stunden",
      "Technisches SEO inklusive",
      "Hosting und Wartung optional ab CHF {carePrice} / Monat"
    ]
  },
  "localSeo": {
    "title": "Webdesign und Webentwicklung in Zürich",
    "desc1": "Sin Digital erstellt professionelle und günstige Websites in Zürich für KMU, Startups und lokale Unternehmen. Als Webagentur Zürich kombinieren wir Webdesign, Webentwicklung und SEO, damit Ihre Website gefunden wird und Anfragen bringt.",
    "desc2": "Sie möchten eine Website in Zürich erstellen lassen? Wir begleiten Sie von der Strategie bis zum Livegang, klar, effizient und persönlich.",
    "selfCheck": "Diese Seite selbst nachmessen",
    "links": [
      "Website Zürich",
      "Günstige Website Zürich",
      "Webdesign Zürich",
      "SEO Agentur Zürich",
      "Webentwicklung Zürich",
      "Digitale Agentur Zürich",
      "Webagentur Zürich",
      "Webdesign Zürcher Unterland"
    ]
  },
  "team": {
    "title": "Wer Ihre Website baut.",
    "role": "Gründer von Sin Digital",
    "bio": "Ich bin Cem Sin. Ich plane, gestalte und programmiere die Websites von Sin Digital selbst, ohne Baukasten. Sie schreiben also direkt mit der Person, die Ihre Seite auch baut."
  },
  "clients": {
    "label": "Kunden"
  },
  "showcase": {
    "title": "Vorher und nachher, am echten Projekt.",
    "intro": "Die alte und die neue Website von Street Food Compassion. Ziehen Sie den Regler und wechseln Sie den Abschnitt.",
    "project": "Street Food Compassion",
    "tabsLabel": "Abschnitt wählen",
    "homeTab": "Startseite",
    "caseLink": "Case Study lesen",
    "allLink": "Alle Projekte ansehen"
  },
  "projects": {
    "title": "Was wir bauen und was es kostet.",
    "intro": "Vier Arten von Websites, jede mit Einstiegspreis und Dauer. Wählen Sie, was zu Ihnen passt, und stellen Sie Ihr Projekt im Konfigurator zusammen.",
    "types": {
      "label": "Umsetzung ca. {weeks}",
      "from": "Ab",
      "priceNote": "Einmalig, inkl. Einrichtung",
      "configure": "{name} konfigurieren"
    },
    "partner": {
      "label": "Betreuung",
      "positioning": "Für Unternehmen, die langfristig von Sin Digital betreut werden möchten. Wir übernehmen Hosting, Updates und laufende Anpassungen, Sie konzentrieren sich auf Ihr Geschäft.",
      "month": "Monat",
      "priceNote": "Laufende Betreuung durch Sin Digital"
    },
    "process": {
      "label": "So arbeiten wir bei Sin Digital",
      "steps": [
        {
          "name": "Erstgespräch",
          "desc": "Wir lernen Ihr Unternehmen kennen, Ihre Zielgruppe, Ihre Dienstleistungen und was Ihnen wichtig ist. Kein Technikgespräch, sondern ein ehrliches Kennenlernen."
        },
        {
          "name": "Angebot",
          "desc": "Sie erhalten ein schriftliches Angebot mit Umfang, Preis und Zeitplan. Erst wenn alles für Sie stimmt, starten wir."
        },
        {
          "name": "Konzeption",
          "desc": "Wir entwickeln Struktur, Design und Inhalte gemeinsam mit Ihnen. Sie sehen frühzeitig, wie Ihre Website aussehen wird, und geben Feedback, bevor die Umsetzung startet."
        },
        {
          "name": "Umsetzung",
          "desc": "Wir bauen Ihre Website sauber und zuverlässig. Sie werden regelmässig informiert, ohne dass Sie sich um technische Details kümmern müssen."
        },
        {
          "name": "Livegang",
          "desc": "Wir testen alles auf Smartphone, Tablet und Desktop, richten Domain und Hosting ein und schalten Ihre Website live. Danach erklären wir Ihnen alles Wichtige."
        },
        {
          "name": "Betreuung",
          "desc": "Nach dem Start sind wir nicht weg. Hosting, Updates, Backups und kleine Anpassungen übernehmen wir auf Wunsch laufend.",
          "link": "Zu den Wartungsplänen"
        }
      ]
    },
    "request": "{name} anfragen",
    "cta": {
      "title": "Lieber zuerst reden?",
      "text": "In einem kurzen, unverbindlichen Gespräch klären wir, was Sie brauchen und ob wir dafür die Richtigen sind.",
      "button": "Gespräch vereinbaren"
    }
  },
  "faq": {
    "title": "Häufige Fragen",
    "intro": "Was vor einem Projekt am häufigsten gefragt wird.",
    "items": [
      {
        "id": 1,
        "question": "Welche Services bietet Sin Digital an?",
        "answer": "Sin Digital kümmert sich um alles, vom ersten Design über die Entwicklung bis hin zur Veröffentlichung. Und wer möchte, kann seine Website auch direkt bei Sin Digital hosten. Kurz gesagt: Wir zeigen es Ihnen, wir bauen es, wir bringen es online."
      },
      {
        "id": 2,
        "question": "Wie lange dauert ein Webdesign-Projekt bei Sin Digital?",
        "answer": `Grundsätzlich starten wir innerhalb von 2 Wochen. Eine Landingpage dauert dann ca. ${weeksRange('landingpage')} Wochen, ein Onepager ${weeksRange('onepager')} Wochen und eine Firmenwebsite ${weeksRange('business')} Wochen, Zusatzfunktionen kommen dazu. Verbindlich ist die Frist im Angebot.`
      },
      {
        "id": 6,
        "question": "Bietet Sin Digital auch SEO für Unternehmen in Zürich an?",
        "answer": "Ja, jede Website von Sin Digital wird von Grund auf suchmaschinenoptimiert. Das umfasst technisches SEO, schnelle Ladezeiten, mobile Optimierung und strukturierte Daten. Keyword-Recherche, lokale Optimierung und Google Business gehören zum SEO-Start, den Sie im Konfigurator dazuwählen."
      },
      {
        "id": 7,
        "question": "Kann ich über meine Website Online-Anfragen und Buchungen erhalten?",
        "answer": "Absolut. Erweiterte Kontaktformulare und auf Wunsch ein Buchungssystem mit automatischen E-Mail-Bestätigungen gibt es für jeden Seitentyp. So können Ihre Kunden rund um die Uhr mit Ihnen in Kontakt treten, ganz ohne Telefonanruf."
      },
      {
        "id": 8,
        "question": "Ist die Website auch für Smartphones optimiert?",
        "answer": "Selbstverständlich. Alle Websites von Sin Digital werden Mobile-First entwickelt. Das bedeutet: Ihre Website sieht auf Smartphones, Tablets und Desktops perfekt aus und lädt blitzschnell. Google bevorzugt mobile-optimierte Websites im Ranking, ein entscheidender Vorteil für Ihr Unternehmen."
      },
      {
        "id": 9,
        "question": "Warum sollte ich eine Digitalagentur aus Zürich wählen?",
        "answer": "Eine Digitalagentur in Zürich wie Sin Digital kennt den lokalen Markt, versteht Schweizer Unternehmen und kann persönliche Beratungsgespräche vor Ort führen. Wir kombinieren lokales Marktverständnis mit internationaler Expertise in Webdesign, SEO und Webentwicklung, damit Ihr Unternehmen online und lokal besser gefunden wird."
      }
    ]
  },
  "reviews": {
    "title": "Was Kunden auf Google schreiben.",
    "intro": "Bewertungen von Kundinnen und Kunden auf Google.",
    "items": [
      {
        "text": "Sin Digital hat mir enorm geholfen, meine Online-Präsenz zu verbessern. Schon nach einer Woche habe ich erstaunliche Resultate gesehen. Herr Sin war vom Start bis zum Abschluss extrem höflich und immer erreichbar.",
        "author": "Leonard Mathier"
      },
      {
        "text": "Sehr guter Service !!",
        "author": "Vasco Simic"
      },
      {
        "text": "Sehr guter Service und eine neue Ära für Coiffeur Zürich, seit er die Website programmiert hat. Ich habe den Laden seit langem nicht so voll gesehen.",
        "author": "Kaan Cebeci"
      },
      {
        "text": "Bester Service!!!!",
        "author": "Louie"
      }
    ],
    "googleButton": "Mehr auf Google lesen"
  },
  "contact": {
    "title": "Erzählen Sie uns von Ihrem Projekt.",
    "subtitle": "Schreiben Sie kurz, was Sie brauchen. Wir antworten in der Regel innerhalb von 24 Stunden und erstellen Ihnen ein unverbindliches Angebot.",
    "locationLabel": "Sin Digital, Standort Zürich",
    "phoneLabel": "Telefon",
    "emailLabel": "E-Mail",
    "followLabel": "Sin Digital folgen"
  }
}

export const konfigurator = {
  "meta": {
    "title": "Projekt-Konfigurator: Was kostet Ihre Website? | Sin Digital",
    "description": "Seitentyp, Umfang, Funktionen, Wartung und Wunschtermin wählen, Preis und Zeitrahmen sehen und innert 24 Stunden ein kostenloses Festpreis-Angebot erhalten. Unverbindlich, ohne Anmeldung.",
    "ogTitle": "Was kostet Ihre Website? Projekt-Konfigurator | Sin Digital"
  },
  "breadcrumb": "Konfigurator",
  "label": "Projekt-Konfigurator",
  "title1": "WAS KOSTET",
  "title2": "IHRE WEBSITE?",
  "intro": "Fünf Entscheidungen, ein Festpreis-Angebot. Wählen Sie Seitentyp, Umfang, Funktionen, Wartung und Wunschtermin, Preis und Zeitrahmen rechnen sofort mit. Am Ende geht die Konfiguration als Anfrage an uns, Ihr Festpreis-Angebot erhalten Sie innert 24 Stunden.",
  "stepWord": "Schritt",
  "ofWord": "von",
  "steps": {
    "type": {
      "title": "Seitentyp",
      "question": "Was soll entstehen?"
    },
    "scope": {
      "title": "Umfang",
      "question": "Wie viele Seiten braucht es?",
      "singleHint": "Mehr als eine Seite? Dann passt die {business}."
    },
    "features": {
      "title": "Funktionen",
      "question": "Was soll die Website können?",
      "hint": "Mehrfachauswahl, alles optional."
    },
    "care": {
      "title": "Wartung",
      "question": "Wer kümmert sich danach?",
      "hint": "Freiwillig und monatlich. Der Betrag kommt nicht zum Projektpreis dazu."
    },
    "timing": {
      "title": "Wunschtermin",
      "question": "Wann soll es losgehen?",
      "hint": "Kurzfristige Starts klären wir im Angebot."
    },
    "request": {
      "title": "Anfrage",
      "question": "Fast geschafft."
    }
  },
  "siteTypes": {
    "landingpage": {
      "name": "Landingpage",
      "desc": "Eine Seite mit einem Ziel: Kampagne, Aktion oder Angebot, gebaut für Anfragen."
    },
    "onepager": {
      "name": "Onepager",
      "desc": "Ihr Unternehmen auf einer Seite zum Durchscrollen: Leistungen, Team, Kontakt."
    },
    "business": {
      "name": "Firmenwebsite",
      "desc": "Mehrere Unterseiten für Leistungen, Referenzen und Team, mit Platz zum Wachsen."
    },
    "custom": {
      "name": "Individuell / Plattform",
      "desc": "Web-App, Portal oder Buchungsplattform mit eigener Logik."
    }
  },
  "pageTiers": {
    "single": {
      "name": "1 Seite"
    },
    "upTo5": {
      "name": "Bis 5 Seiten"
    },
    "upTo10": {
      "name": "6 bis 10 Seiten"
    },
    "upTo20": {
      "name": "11 bis 20 Seiten"
    },
    "over20": {
      "name": "Mehr als 20 Seiten"
    }
  },
  "features": {
    "multilingual": {
      "name": "Mehrsprachig",
      "desc": "Für jede zusätzliche Sprache, mit eigenen URLs und sauber für Google."
    },
    "shop": {
      "name": "Shop",
      "desc": "Produkte, Warenkorb und Bezahlung, direkt auf der Website."
    },
    "booking": {
      "name": "Online-Buchung",
      "desc": "Termine oder Reservationen rund um die Uhr, ohne Anruf."
    },
    "cms": {
      "name": "Redaktionssystem (CMS)",
      "desc": "Texte und Bilder selbst pflegen, ohne Entwickler."
    },
    "seo": {
      "name": "SEO-Start",
      "desc": "Keyword-Recherche, lokale Optimierung und Google Business."
    },
    "branding": {
      "name": "Logo / Branding",
      "desc": "Logo, Farben und Schrift, die zur neuen Website passen."
    }
  },
  "languages": {
    "label": "Zusätzliche Sprachen",
    "hint": "Neben der Hauptsprache. Preis und Dauer gelten pro Sprache.",
    "one": "zusätzliche Sprache",
    "many": "zusätzliche Sprachen"
  },
  "timings": {
    "asap": {
      "name": "So schnell wie möglich",
      "desc": "Start in den nächsten Wochen. Ob das klappt, klären wir im Angebot."
    },
    "soon": {
      "name": "In den nächsten 1 bis 3 Monaten",
      "desc": "Der übliche Weg: Kennenlernen, Konzept, Start."
    },
    "flexible": {
      "name": "Flexibel",
      "desc": "Kein fester Termin, wir planen gemeinsam."
    },
    "date": {
      "name": "Individueller Termin",
      "desc": "Sie nennen ein Datum, wir planen darauf hin."
    }
  },
  "start": {
    "label": "Wunschdatum",
    "hint": "Frühestens heute, als Richtwert für die Planung."
  },
  "dateLocale": "de-CH",
  "summary": {
    "title": "Zusammenfassung",
    "from": "ab",
    "fromStart": "Ab",
    "offer": "Ihr Festpreis-Angebot erhalten Sie innert 24 Stunden.",
    "firstCall": "Innert 24 Stunden melden wir uns für ein Erstgespräch. Den Festpreis erhalten Sie nach dem Gespräch.",
    "duration": "Dauer ca.",
    "week": "Woche",
    "weeks": "Wochen",
    "weeksOnRequest": "Zeitrahmen nach Gespräch",
    "onRequest": "nach Gespräch",
    "included": "inbegriffen",
    "perLanguage": "pro Sprache",
    "selection": "Ihre Auswahl",
    "notes": [
      "Ab-Preise. Den Festpreis erhalten Sie mit dem Angebot.",
      "Einmalpreise inklusive Einrichtung. Domain und andere Drittanbieter-Kosten weisen wir im Angebot separat aus.",
      "Hosting und Wartung sind optional, ab CHF {carePrice} pro Monat."
    ]
  },
  "care": {
    "none": {
      "name": "Keine Wartung",
      "desc": "Hosting, Updates und Backups liegen bei Ihnen."
    },
    "perMonth": "pro Monat"
  },
  "guide": {
    "open": "Ich weiss nicht, was ich brauche",
    "title": "Drei Fragen, ein Vorschlag",
    "questions": {
      "goal": {
        "question": "Was soll die Website vor allem tun?",
        "options": {
          "offer": "Ein einzelnes Angebot bekannt machen, zum Beispiel eine Aktion, einen Kurs oder einen Anlass",
          "company": "Zeigen, wer wir sind und was wir machen",
          "tool": "Kunden sollen sich einloggen oder online etwas Eigenes erledigen (Portal, Web-App)"
        }
      },
      "amount": {
        "question": "Wie viel gibt es zu zeigen?",
        "options": {
          "one": "Das hat auf einer Seite Platz",
          "several": "Mehrere Themen, die je eine eigene Seite brauchen"
        }
      },
      "growth": {
        "question": "Kommt später noch etwas dazu?",
        "options": {
          "no": "Nein, das bleibt etwa so",
          "yes": "Ja, wir wollen ausbauen"
        }
      }
    },
    "submit": "Vorschlag anzeigen",
    "cancel": "Selber wählen",
    "missing": "Bitte beantworten Sie alle drei Fragen.",
    "result": "Unser Vorschlag: {name}. Sie können jederzeit etwas anderes wählen."
  },
  "plan": {
    "label": "Zeitplan",
    "start": "Start",
    "draft": "Entwurf",
    "acceptance": "Abnahme",
    "online": "online"
  },
  "receipt": {
    "total": "Projektpreis",
    "once": "einmalig",
    "print": "Als PDF speichern",
    "copy": "Link kopieren",
    "copied": "Link kopiert",
    "copyFailed": "Kopieren hat nicht geklappt. Hier ist der Link:"
  },
  "sent": {
    "title": "So geht es weiter",
    "thanks": "Vielen Dank! Ihre Nachricht wurde erfolgreich gesendet.",
    "steps": {
      "reply": {
        "name": "Antwort innert 24 Stunden",
        "desc": "Wir schauen Ihre Auswahl an und melden uns bei Ihnen."
      },
      "call": {
        "name": "Erstgespräch",
        "desc": "Wir klären, was Sie brauchen. Den Festpreis erhalten Sie nach dem Gespräch."
      },
      "offer": {
        "name": "Angebot zum Festpreis",
        "desc": "Schriftlich, mit Umfang, Preis und Zeitplan."
      },
      "start": {
        "name": "Start",
        "desc": "Erst wenn alles für Sie stimmt, starten wir."
      }
    }
  },
  "next": "Weiter",
  "back": "Zurück",
  "toRequest": "Zur Anfrage",
  "request": {
    "title": "Konfiguration als Anfrage senden",
    "text": "Ihre Auswahl geht mit. Ergänzen Sie Name, E-Mail und ein paar Worte zu Ihrem Vorhaben.",
    "submit": "Kostenloses Angebot anfordern"
  },
  "configuration": {
    "type": "Seitentyp",
    "scope": "Umfang",
    "features": "Funktionen",
    "none": "keine",
    "timing": "Wunschtermin",
    "startOpen": "Individueller Termin, Datum offen",
    "care": "Wartung",
    "price": "Projektpreis",
    "weeks": "Zeitrahmen",
    "next": "Nächster Schritt"
  }
}

export const projekte = {
  "meta": {
    "title": "Projekte: Websites und Web-Apps aus Zürich | Sin Digital",
    "description": "Drei Projekte, drei Ausgangslagen: Vereins-Plattform mit Bewerbungen und Reservationen, Anfrageformular für einen Haustechnik-Betrieb, erste Website für einen Barber Shop. Mit Ausgangslage, Lösung und Ergebnis.",
    "ogTitle": "Projekte von Sin Digital: Websites und Web-Apps aus Zürich"
  },
  "breadcrumb": "Projekte",
  "label": "Projekte",
  "title1": "GEBAUT,",
  "title2": "NICHT BEHAUPTET.",
  "intro": "Keine Mockups, keine Platzhalter: echte Websites für echte Betriebe, live und öffentlich einsehbar. Ausgangslage, Lösung, Ergebnis.",
  "all": "Alle Projekte",
  "caseStudy": "Case Study",
  "firstSite": "Erste Website",
  "visit": "Live-Seite öffnen",
  "readMore": "Case Study lesen",
  "madeWith": "Umgesetzt mit",
  "clientLabel": "Kunde",
  "yearLabel": "Jahr",
  "sections": {
    "situation": "Ausgangslage",
    "solution": "Lösung",
    "result": "Ergebnis"
  },
  "metrics": {
    "title": "Auf einen Blick",
    "tests": "Automatisierte Tests",
    "languages": "Sprachen"
  },
  "compare": {
    "title": "Vorher / Nachher",
    "before": "Vorher",
    "after": "Nachher",
    "handle": "Vergleich verschieben"
  },
  "devices": {
    "title": "Ansicht je Gerät",
    "label": "Gerät wählen",
    "phone": "Handy",
    "tablet": "Tablet",
    "desktop": "Desktop",
    "alt": "{name} in der Ansicht {device}"
  },
  "tour": {
    "label": "Rundgang",
    "comparedTitle": "Abschnitt für Abschnitt",
    "comparedIntro": "Dieselben Bereiche, alt und neu. Ziehen Sie den Regler und vergleichen Sie selbst.",
    "addedLabel": "Neu",
    "addedTitle": "Neu dazugekommen",
    "addedIntro": "Diese Bereiche gab es auf der alten Seite nicht.",
    "tourTitle": "Ein Blick in die Seite",
    "tourIntro": "Die wichtigsten Bereiche der Live-Seite.",
    "newTag": "Neu"
  },
  "compareBadge": "Vorher / Nachher",
  "tech": "Technik",
  "next": "Nächstes Projekt",
  "cta": {
    "title": "Ihr Projekt als Nächstes?",
    "text": "Konfigurieren Sie Ihre Website in zwei Minuten oder schreiben Sie uns direkt.",
    "configure": "Zum Konfigurator",
    "contact": "Kontakt aufnehmen"
  },
  "items": {
    "street-food-compassion": {
      "name": "Street Food Compassion",
      "client": "Verein Street Food Compassion, Baden AG",
      "tagline": "Festivals, Weihnachtszauber und ein Adminbereich, der die Handarbeit abschafft.",
      "summary": "Web-App für Vereinsanlässe: Bewerbungen von Standbetreibern, Online-Reservation fürs Fondue-Chalet und ein geschützter Adminbereich.",
      "situation": "Der Verein hatte eine fast leere WordPress-Seite unter dem alten Vereinsnamen. Vom neuen Badener Weihnachtszauber stand dort nichts, und wer als Standbetreiber mitmachen wollte, bewarb sich per Mail, mit Rückfragen, Anhängen und Handarbeit auf beiden Seiten.",
      "solution": "Eine Web-App statt einer Broschüre: React und Vite im Frontend, Spring Boot im Backend. Zwei Welten mit eigener Stimmung, Street Food Festivals und Badener Weihnachtszauber, gestaltet mit Licht als Material: warme Glut auf der einen, Tannennacht auf der anderen Seite. Anbieter bewerben sich in einem mehrstufigen Formular, getrennt nach Food und Waren, mit Foto-Upload und Stromrechner. Gäste reservieren das Fondue-Chalet online in Zeitfenstern. Im geschützten Adminbereich mit Rollen verwaltet der Verein Bewerbungen und Reservationen, verschickt Mailvorlagen und exportiert nach Excel und PDF. Über 170 automatisierte Tests sichern das Ganze ab.",
      "result": "Bewerbungen und Reservationen laufen digital an einem Ort zusammen statt über Mailfächer und Excel-Listen. Der Verein sieht auf einen Blick, wer dabei ist, und Besucherinnen und Besucher finden beide Anlässe unter einem Namen.",
      "sections": {
        "festivals": {
          "title": "Street Food Festivals",
          "before": "Flyer, Rückblick und Fotos untereinander auf einer langen Seite.",
          "after": "Eigene Seite mit dem Angebot für Firmen- und Vereinsanlässe und direktem Weg zur Anfrage."
        },
        "verein": {
          "title": "Der Verein",
          "before": "Der Vorstand als Bild, noch unter dem alten Vereinsnamen.",
          "after": "Wer der Verein ist, was er macht und wer im Vorstand sitzt, klar gegliedert."
        },
        "kontakt": {
          "title": "Kontakt",
          "before": "Eine Karte und drei Icons, kein Formular.",
          "after": "Kontaktformular mit Betreff-Auswahl, daneben E-Mail und Telefon."
        },
        "weihnachtszauber": {
          "title": "Badener Weihnachtszauber",
          "note": "Eigene Welt für den Weihnachtsmarkt mit Datum, Ort und Anmeldung für Standbetreiber."
        },
        "bewerbung": {
          "title": "Ausstellerbewerbung",
          "note": "Bewerbung in sechs Schritten, getrennt nach Waren und Food."
        },
        "chalet": {
          "title": "Fondue-Chalet",
          "note": "Eigene Seite fürs Fondue-Chalet mit Online-Reservation."
        }
      }
    },
    "naveron-amel": {
      "name": "Naveron Amel",
      "client": "Uhrenmarke aus der Schweiz",
      "tagline": "Erste Website, noch vor der ersten Kollektion.",
      "summary": "Zweisprachige Ankündigungsseite mit Anmeldung für eine neue Schweizer Uhrenmarke, die ihre erste Kollektion vorbereitet.",
      "situation": "Naveron Amel ist eine neue Uhrenmarke aus der Schweiz und bereitet ihre erste Kollektion vor. Eine Website gab es noch nicht. Wer von der Marke hörte, fand online nichts und konnte sich nirgends vormerken lassen.",
      "solution": "Eine bewusst reduzierte Seite auf Deutsch und Englisch: der Markenname, ein Satz und ein Feld für die E-Mail-Adresse. Wer sich einträgt, wird benachrichtigt, sobald die Kollektion vorgestellt wird. Die Anmeldung verlangt eine ausdrückliche Einwilligung und ist mit einem unsichtbaren Feld gegen Spam geschützt. Gebaut mit HTML, CSS und JavaScript, die Schrift liegt auf dem eigenen Server, gehostet auf Netlify.",
      "result": "Die Marke ist online, bevor die erste Uhr vorgestellt ist, und kann vom ersten Tag an Interessenten für den Start sammeln.",
      "sections": {
        "englisch": {
          "title": "Englische Version",
          "note": "Dieselbe Seite auf Englisch, umschaltbar oben rechts."
        },
        "danke": {
          "title": "Bestätigung",
          "note": "Nach der Anmeldung folgt eine eigene Bestätigungsseite."
        }
      }
    },
    "rh-haustechnik": {
      "name": "RH Haustechnik",
      "client": "RH Haustechnik GmbH, Urdorf",
      "tagline": "Vom Anruf zur vollständigen Anfrage.",
      "summary": "Neue statische Website für einen Haustechnik-Betrieb mit ausführlichem Anfrageformular und Spamschutz.",
      "beforeAlt": "Alte Website von RH Haustechnik, März 2025",
      "afterAlt": "Neue Website von RH Haustechnik, gleicher Ausschnitt",
      "situation": "Die bisherige Website war veraltet und hatte kein Kontaktformular. Wer etwas brauchte, musste anrufen.",
      "solution": "Eine komplett neue, schnelle statische Website, mobil optimiert und auf das Wesentliche reduziert. Herzstück ist ein ausführliches Anfrageformular: Leistung, Objekttyp, Ort, Adresse, Terminwunsch und Nachricht, verschickt über EmailJS und gegen Spam geschützt mit Cloudflare Turnstile. Jede Anfrage landet direkt im Postfach des Betriebs. Gehostet wird auf Hostpoint.",
      "result": "Kundinnen und Kunden stellen ihre Anfrage strukturiert online, mit allen Angaben, die der Betrieb für eine Offerte braucht. RH Haustechnik erhält vollständige Anfragen und spart sich Rückfragen.",
      "sections": {
        "leistungen": {
          "title": "Leistungen",
          "note": "Jede Leistung mit Bild und Beschreibung auf einer eigenen Seite."
        },
        "referenzen": {
          "title": "Referenzen",
          "note": "Abgeschlossene Projekte, filterbar nach Kategorie."
        },
        "notfall": {
          "title": "24/7 Notfall",
          "note": "Die Notfallnummer gross und sofort antippbar."
        },
        "anfrage": {
          "title": "Offerte anfragen",
          "note": "Anfrageformular neben Telefon, E-Mail und Adresse."
        }
      }
    },
    "coiffeur-zuerich": {
      "name": "Coiffeur Zürich",
      "client": "Barber Shop, Forchstrasse 26, Zürich Seefeld",
      "tagline": "Erste Website, und Termine gleich online.",
      "summary": "Zweisprachige Website mit Online-Terminbuchung, Preisliste, Galerie und lokalem SEO für einen Barber Shop im Seefeld.",
      "situation": "Der Barber Shop an der Forchstrasse im Zürcher Seefeld hatte keine eigene Website. Wer den Salon suchte, fand keine Seite, die Angebot, Preise und Termine zeigt.",
      "solution": "Eine zweisprachige Website auf Deutsch und Englisch mit Online-Terminbuchung, Preisliste, Galerie, Bewertungen, Standort und FAQ. Lokal suchmaschinenoptimiert auf Begriffe wie „Coiffeur Zürich“ und „Barber Shop Seefeld“. Gebaut mit HTML5, CSS3 und Vanilla JavaScript, gehostet auf Netlify. Das Kontaktformular ist mit Cloudflare Turnstile gegen Spam geschützt und schreibt Anfragen direkt in Google Sheets.",
      "result": "Der Salon ist erstmals online auffindbar, auch für englischsprachige Kundschaft, und Termine lassen sich direkt buchen, rund um die Uhr.",
      "sections": {
        "galerie": {
          "title": "Galerie",
          "note": "Einblicke in den Salon."
        },
        "preise": {
          "title": "Preise",
          "note": "Alle Preise offen auf der Seite."
        },
        "termin": {
          "title": "Terminbuchung",
          "note": "Termin mit Datum, Uhrzeit und Dienstleistung online anfragen."
        }
      }
    }
  }
}

export const websiteCheck = {
  "meta": {
    "title": "Website-Check: Wie schnell und sichtbar ist Ihre Website? | Sin Digital",
    "description": "Kostenloser Website-Check mit Google PageSpeed Insights: Performance, SEO, Barrierefreiheit und Best Practices Ihrer Website als Score, dazu drei konkrete Tipps. Ohne Anmeldung.",
    "ogTitle": "Website-Check: Wie schnell und sichtbar ist Ihre Website?"
  },
  "breadcrumb": "Website-Check",
  "label": "Website-Check",
  "title1": "WIE GUT IST",
  "title2": "IHRE WEBSITE?",
  "intro": "URL eingeben, Google misst Ihre Seite auf einem simulierten Smartphone. Sie bekommen vier Scores und drei Tipps, die Sie verstehen, ohne Technik-Studium. Kostenlos, ohne Anmeldung.",
  "form": {
    "label": "Adresse Ihrer Website",
    "placeholder": "www.ihre-website.ch",
    "submit": "Website prüfen",
    "checking": "Wird geprüft …",
    "selfCheck": "Diese Seite selbst nachmessen",
    "invalid": "Bitte geben Sie eine gültige Adresse ein, zum Beispiel www.ihre-website.ch."
  },
  "progress": {
    "title": "Google misst gerade",
    "seconds": "Sekunden",
    "phases": [
      "Verbindung zu PageSpeed Insights",
      "Seite wird auf einem simulierten Smartphone geladen",
      "Lighthouse misst Performance, SEO und Barrierefreiheit",
      "Fast fertig, grosse Seiten brauchen länger"
    ],
    "hint": "Eine Messung dauert meist 20 bis 40 Sekunden."
  },
  "result": {
    "title": "Ergebnis für",
    "measured": "Google PageSpeed Insights, mobil. Werte schwanken je nach Server und Tageszeit.",
    "scores": {
      "performance": "Performance",
      "accessibility": "Barrierefreiheit",
      "bestPractices": "Best Practices",
      "seo": "SEO"
    },
    "tipsTitle": "Drei Tipps mit der grössten Wirkung",
    "allGood": "Starke Seite. Die üblichen Bremsen sind hier nicht zu finden; bleiben Sie dran und messen Sie nach grösseren Änderungen erneut.",
    "again": "Andere Website prüfen",
    "cta": {
      "title": "Soll Sin Digital das für Sie fixen?",
      "text": "Wir schauen uns die Messung an und sagen Ihnen in einem kurzen Gespräch, was sich lohnt und was nicht.",
      "button": "Ja, bitte anschauen",
      "secondary": "Oder gleich neu konfigurieren"
    }
  },
  "errors": {
    "unreachable": "Google konnte diese Adresse nicht laden. Prüfen Sie die Schreibweise, und ob die Seite öffentlich erreichbar ist.",
    "rateLimit": "Gerade laufen zu viele Prüfungen. Bitte in ein paar Minuten noch einmal versuchen.",
    "timeout": "Die Messung hat zu lange gedauert. Das passiert bei sehr grossen Seiten; bitte noch einmal versuchen.",
    "generic": "Die Messung ist fehlgeschlagen. Bitte später noch einmal versuchen.",
    "retry": "Noch einmal versuchen"
  },
  "tips": {
    "render-blocking-resources": {
      "title": "CSS und Scripts blockieren den ersten Eindruck",
      "text": "Stylesheets und Scripts im Kopf der Seite halten den Browser auf, bevor er etwas zeigt. Kritisches CSS inline, der Rest später."
    },
    "uses-responsive-images": {
      "title": "Bilder sind zu gross für den Bildschirm",
      "text": "Die Seite liefert Bilder in Desktop-Grösse auch aufs Smartphone. Passende Grössen pro Gerät sparen oft über die Hälfte der Daten."
    },
    "modern-image-formats": {
      "title": "Alte Bildformate",
      "text": "JPEG und PNG sind deutlich grösser als WebP oder AVIF bei gleicher Qualität."
    },
    "unused-javascript": {
      "title": "Viel JavaScript, das nicht gebraucht wird",
      "text": "Grosse Script-Pakete laden Code, der auf dieser Seite nie läuft. Aufteilen und nur laden, was die Seite braucht."
    },
    "unused-css-rules": {
      "title": "CSS mit viel Ballast",
      "text": "Ein grosser Teil des Stylesheets wird auf dieser Seite nicht verwendet."
    },
    "uses-text-compression": {
      "title": "Texte werden unkomprimiert geliefert",
      "text": "HTML, CSS und JavaScript sollten gzip- oder brotli-komprimiert vom Server kommen, das ist eine Server-Einstellung."
    },
    "server-response-time": {
      "title": "Der Server antwortet langsam",
      "text": "Der erste Byte lässt auf sich warten. Hosting, Caching oder das CMS bremsen, bevor die Seite überhaupt beginnt."
    },
    "font-display": {
      "title": "Schriften verzögern den Text",
      "text": "Webfonts ohne font-display lassen Text unsichtbar, bis die Schrift geladen ist."
    },
    "largest-contentful-paint": {
      "title": "Der grösste Inhalt erscheint spät",
      "text": "Das Hauptbild oder die Überschrift braucht zu lange. Bild vorladen, Grösse festlegen, Render-Blocker entfernen."
    },
    "cumulative-layout-shift": {
      "title": "Die Seite springt beim Laden",
      "text": "Elemente verschieben sich, während Bilder oder Schriften laden. Breite und Höhe für Bilder und Platz für Einbettungen reservieren."
    },
    "total-blocking-time": {
      "title": "Die Seite reagiert verzögert",
      "text": "JavaScript blockiert den Hauptthread. Weniger Scripts, später laden, Aufgaben aufteilen."
    },
    "image-alt": {
      "title": "Bilder ohne Alternativtext",
      "text": "Screenreader und Google wissen nicht, was auf den Bildern ist. Jedes bedeutsame Bild braucht ein alt-Attribut."
    },
    "color-contrast": {
      "title": "Zu wenig Kontrast",
      "text": "Text ist auf seinem Hintergrund schwer lesbar. Mindestens 4.5:1 für Fliesstext."
    },
    "document-title": {
      "title": "Seitentitel fehlt",
      "text": "Der Titel ist das Wichtigste in den Suchergebnissen. Jede Seite braucht einen eigenen, aussagekräftigen Titel."
    },
    "meta-description": {
      "title": "Beschreibung für Google fehlt",
      "text": "Ohne Meta-Description wählt Google selbst einen Textausschnitt. Eine gute Beschreibung erhöht die Klickrate."
    },
    "link-text": {
      "title": "Links ohne Aussage",
      "text": "„Hier klicken“ sagt Google und Screenreadern nichts. Linktexte sollen das Ziel beschreiben."
    },
    "is-crawlable": {
      "title": "Die Seite sperrt Google aus",
      "text": "Ein noindex oder die robots.txt verhindert, dass die Seite in den Suchergebnissen erscheint."
    },
    "viewport": {
      "title": "Nicht für Smartphones eingerichtet",
      "text": "Ohne Viewport-Angabe zeigt das Smartphone die Desktop-Ansicht winzig an."
    },
    "errors-in-console": {
      "title": "Fehler im Browser",
      "text": "Die Seite wirft JavaScript-Fehler. Oft harmlos, manchmal der Grund für kaputte Funktionen."
    },
    "is-on-https": {
      "title": "Kein HTTPS",
      "text": "Ohne Verschlüsselung warnt der Browser, und Google stuft die Seite ab."
    },
    "target-size": {
      "title": "Zu kleine Schaltflächen",
      "text": "Links und Buttons sind auf dem Smartphone schwer zu treffen. Mindestens 24 × 24 Pixel mit Abstand."
    },
    "heading-order": {
      "title": "Überschriften in falscher Reihenfolge",
      "text": "Übersprungene Überschriften-Ebenen verwirren Screenreader und Suchmaschinen."
    }
  },
  "about": {
    "title": "Was der Website-Check prüft",
    "items": [
      {
        "title": "Performance",
        "text": "Wie schnell Ihre Seite auf einem Smartphone mit mittlerem Netz sichtbar und bedienbar ist."
      },
      {
        "title": "SEO",
        "text": "Ob Google die Seite lesen, verstehen und einordnen kann: Titel, Beschreibung, Links, Mobile-Tauglichkeit."
      },
      {
        "title": "Barrierefreiheit",
        "text": "Ob Menschen mit Screenreader, Tastatur oder schwachen Augen die Seite nutzen können."
      },
      {
        "title": "Best Practices",
        "text": "Sicherheit, aktuelle Technik, keine Fehler im Browser."
      }
    ],
    "note": "Die Messung läuft bei Google (PageSpeed Insights). Sin Digital speichert weder Ihre Adresse noch das Ergebnis."
  }
}

export const wartung = {
  "meta": {
    "title": "Wartung & Hosting: Betreuung ab CHF 39 pro Monat | Sin Digital",
    "description": "Drei Betreuungspakete für Ihre Website: Hosting, Sicherheitsupdates, Backups, Monitoring, Änderungen und feste Reaktionszeit. Klar abgegrenzt, ab CHF 39 pro Monat.",
    "ogTitle": "Wartung & Hosting: Betreuung ab CHF 39 pro Monat"
  },
  "breadcrumb": "Wartung",
  "label": "Wartung & Hosting",
  "title1": "GEBAUT",
  "title2": "UND BETREUT.",
  "intro": "Eine Website ist kein Projekt, das endet. Updates, Backups, Monitoring und kleine Änderungen: drei Pakete, klar abgegrenzt. Sie wählen, wie viel Betreuung Sie wollen.",
  "billing": {
    "label": "Abrechnung",
    "monthly": "Monatlich",
    "yearly": "Jährlich",
    "perMonth": "pro Monat",
    "perYear": "pro Jahr",
    "save": "{months} Monate geschenkt",
    "equals": "entspricht CHF {price} pro Monat"
  },
  "featured": "Meistgewählt",
  "choose": "Paket anfragen",
  "includesAll": "Alles aus {plan}, plus",
  "plans": {
    "basis": {
      "tagline": "Die Grundsicherung: Ihre Website bleibt online, aktuell und gesichert."
    },
    "business": {
      "tagline": "Für Betriebe, bei denen die Website Anfragen bringt und nicht stillstehen darf."
    },
    "premium": {
      "tagline": "Für alle, die regelmässig etwas ändern wollen und eine schnelle Reaktion erwarten."
    }
  },
  "rows": {
    "hosting": "Hosting",
    "updates": "Updates",
    "backups": "Backups",
    "monitoring": "Monitoring",
    "changeMinutes": "Änderungen pro Monat",
    "response": "Reaktionszeit"
  },
  "values": {
    "hosting": {
      "true": "inklusive"
    },
    "updates": {
      "security": "Sicherheitsupdates"
    },
    "backups": {
      "weekly": "wöchentlich",
      "daily": "täglich"
    },
    "monitoring": {
      "none": "–",
      "performance": "Performance-Überwachung",
      "advanced": "erweitertes Monitoring"
    },
    "changeMinutes": {
      "15": "bis 15 Minuten",
      "30": "bis 30 Minuten",
      "60": "bis 1 Stunde"
    },
    "response": {
      "threeDays": "max. 3 Werktage",
      "twoDays": "max. 2 Werktage",
      "oneDay": "max. 1 Werktag, priorisiert"
    }
  },
  "compareTitle": "Die Pakete im Vergleich",
  "note": {
    "before": "Alle Preise in CHF. Hosting und Wartung sind freiwillig: Nach vollständiger Bezahlung gehört Ihre Website Ihnen. Die Betreuung ergänzt eine bestehende Website; eine neue Website konfigurieren Sie im ",
    "link": "Konfigurator",
    "after": "."
  },
  "faqTitle": "Fragen zur Betreuung",
  "faq": [
    {
      "q": "Was ist in der Betreuung enthalten?",
      "a": "Je nach Paket: Hosting, Sicherheitsupdates, regelmässige Backups, Monitoring und ein Kontingent für kleine Änderungen wie neue Texte, Bilder oder Öffnungszeiten. Dazu eine feste Reaktionszeit, wenn etwas nicht funktioniert."
    },
    {
      "q": "Wie lange läuft der Vertrag, und wie kann ich kündigen?",
      "a": "Die Mindestlaufzeit beträgt 6 Monate ab Abnahme Ihrer Website (in der Regel der Livegang). Danach können Sie mit 30 Tagen Frist auf Monatsende schriftlich kündigen. Bei jährlicher Zahlung läuft der Vertrag bis zum Ende des bezahlten Jahres."
    },
    {
      "q": "Kann ich das Paket später wechseln?",
      "a": "Ja. In ein grösseres Paket können Sie jederzeit auf den nächsten Monat wechseln. In ein kleineres Paket nach der Mindestlaufzeit, bei jährlicher Zahlung auf Ende des bezahlten Jahres. Eine Umstellungsgebühr gibt es nicht."
    },
    {
      "q": "Was passiert, wenn meine Änderungswünsche die enthaltene Zeit übersteigen?",
      "a": "Wir sagen es Ihnen vorher. Grössere Anpassungen offerieren wir separat. Zusätzliche Arbeit verrechnen wir zu CHF 120.– pro Stunde, aber nur nach Ihrem Ja."
    },
    {
      "q": "Brauche ich ein Paket, wenn Sin Digital meine Website gebaut hat?",
      "a": "Nein. Nach vollständiger Bezahlung gehört die Website Ihnen. Ohne Paket liegen Hosting, Updates und Backups bei Ihnen oder Ihrem Anbieter."
    },
    {
      "q": "Betreut Sin Digital auch Websites, die jemand anderes gebaut hat?",
      "a": "Meistens ja. Wir schauen uns die Technik kurz an und sagen Ihnen, ob und in welchem Paket die Betreuung sinnvoll ist."
    },
    {
      "q": "Wie schnell reagiert Sin Digital, wenn die Website nicht läuft?",
      "a": "Innerhalb der Reaktionszeit Ihres Pakets: spätestens nach 3 Werktagen im Basis-Paket, nach 2 Werktagen im Business-Paket und nach 1 Werktag, priorisiert, im Premium-Paket. Reaktionszeit heisst: Wir melden uns und beginnen mit der Analyse. Als Werktage zählen Montag bis Freitag ohne Feiertage im Kanton Zürich."
    },
    {
      "q": "Wo wird gehostet, und wem gehören die Daten?",
      "a": "Bei etablierten Anbietern wie Hostpoint oder Netlify, passend zum Projekt. Domain, Inhalte und Daten gehören Ihnen. Wenn Sie kündigen, erhalten Sie Ihre Website-Dateien und Inhalte kostenlos."
    },
    {
      "q": "Wie wird abgerechnet?",
      "a": "Monatlich oder jährlich per Rechnung, bezahlt per Banküberweisung oder TWINT. Bei jährlicher Abrechnung zahlen Sie 10 statt 12 Monate."
    }
  ]
}

// Texte der Artikel selbst: src/data/articles.js.
export const ratgeber = {
  "metaTitle": "Ratgeber: Website planen, Kosten, Baukasten | Sin Digital",
  "breadcrumb": "Ratgeber",
  "title": "Ratgeber",
  "lead": "Was Sie wissen sollten, bevor Sie eine Website in Auftrag geben oder selbst bauen. Mit unseren eigenen Preisen, gerechnet statt geschätzt.",
  "contact": "Kontakt aufnehmen"
}

export const links = {
  "title": "Links | Sin Digital",
  "description": "Projekte, Konfigurator, Website-Check und Kontakt von Sin Digital auf einen Blick.",
  "heading": "Websites für KMU, Vereine und neue Marken.",
  "otherLanguage": "English",
  "items": {
    "projects": { "name": "Projekte", "desc": "Websites, die wir gebaut haben" },
    "configurator": { "name": "Konfigurator", "desc": "Preis und Dauer Ihrer Website berechnen" },
    "websiteCheck": { "name": "Website-Check", "desc": "Ihre Website kostenlos messen" },
    "contact": { "name": "Kontakt", "desc": "Projekt anfragen" }
  }
}
