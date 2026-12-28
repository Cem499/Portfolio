import { Fragment } from 'react'
import Seo from '../components/Seo.jsx'
import { configuratorPath } from '../data/navigation.js'
import { chf, entryPrice, siteTypes, weeksText } from '../data/pricing.js'
import schema from '../data/schema/guenstigeWebsite.js'
import { konfigurator } from '../i18n/de.js'
import '../styles/landing.css'
import '../styles/landing-price.css'

// guenstige-website-zuerich.html: SEO-Landingpage, nur Deutsch, ohne JavaScript ausgeliefert.
export default function GuenstigeWebsite() {
  return (
    <>
      <Seo htmlAttributes={{ lang: 'de-CH' }} jsonLd={schema}>
        <title>{"Günstige Website Zürich | Professionell ab CHF 990 | Sin Digital"}</title>
        <meta name="description" content="Günstige Website in Zürich erstellen lassen: professionell, modern und SEO-bereit ab CHF 990. Kein Billig-Ergebnis, sondern faire Preise mit Profi-Qualität. Ideal für KMU in Zürich." />
        <meta name="keywords" content="günstige Website Zürich, Website Zürich günstig, professionelle Website Zürich günstig, KMU Website Zürich, billige Website Zürich, preiswerte Website Zürich, Website günstig erstellen lassen Zürich, Homepage günstig Zürich" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
        <meta name="geo.region" content="CH-ZH" />
        <meta name="geo.placename" content="Zurich" />
        <meta name="author" content="Sin Digital, Digitalagentur Zürich" />
        <meta name="theme-color" content="#050505" />
        <link rel="canonical" href="https://www.sin-digital.com/guenstige-website-zuerich.html" />
        <link rel="alternate" hrefLang="de-CH" href="https://www.sin-digital.com/guenstige-website-zuerich.html" />
        <link rel="alternate" hrefLang="x-default" href="https://www.sin-digital.com/guenstige-website-zuerich.html" />
        <link rel="icon" type="image/webp" href="/assets/ICON-Logo_Sin-Digital.webp" />
        <link rel="manifest" href="/manifest.json" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Günstige Website Zürich | Professionell ab CHF 990 | Sin Digital" />
        <meta property="og:description" content="Günstige und professionelle Website in Zürich erstellen lassen. Faire Preise, starkes Design, technisches SEO inklusive." />
        <meta property="og:url" content="https://www.sin-digital.com/guenstige-website-zuerich.html" />
        <meta property="og:image" content="https://www.sin-digital.com/assets/ICON-Logo_Sin-Digital.webp" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Sin Digital, Günstige Website in Zürich" />
        <meta property="og:site_name" content="Sin Digital" />
        <meta property="og:locale" content="de_CH" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@sindigital" />
        <meta name="twitter:title" content="Günstige Website Zürich | Sin Digital" />
        <meta name="twitter:description" content="Günstige Website in Zürich ab CHF 990. Professionell, SEO-optimiert, mobile-first. Jetzt anfragen." />
        <meta name="twitter:image" content="https://www.sin-digital.com/assets/ICON-Logo_Sin-Digital.webp" />
      </Seo>
      <main className="wrap">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          {" › "}
          <strong>Günstige Website Zürich</strong>
        </nav>
        <h1>Günstige Website Zürich, professionell ab CHF 990</h1>
        <p className="lead">
          {"Sie suchen eine "}
          <strong>günstige Website in Zürich</strong>
          , wollen aber kein Billig-Ergebnis? Sin Digital verbindet faire Preise mit professioneller Qualität. Modernes Design, schnelle Ladezeiten und SEO-Basis ab CHF 990.
        </p>
        <div className="price-highlight">
          <strong>Ab CHF 990 einmalig</strong>
          {`, als Landingpage mit Mobile-Optimierung, SEO-Basis und Kontaktformular. Onepager ab CHF ${entryPrice('onepager')}, Firmenwebsite mit bis zu 5 Seiten ab CHF ${entryPrice('business')}. Keine versteckten Kosten.`}
        </div>
        <div className="card">
          <h2>{"Was bedeutet \"günstig\" bei Sin Digital?"}</h2>
          <p>
            Günstig heisst bei uns nicht billig. Es bedeutet: faire Preise für professionelle Arbeit. Sin Digital arbeitet schlank und effizient, klare Pakete, kein unnötiger Overhead, keine aufgeblähten Strukturen. Das spart Kosten, ohne bei der Qualität zu sparen.
          </p>
          <p>
            {"Während viele Zürcher Webagenturen Preise ab CHF 5'000 aufrufen, erhalten Sie bei Sin Digital eine hochwertige Website, die professionell aussieht, bei Google Zürich sichtbar ist und neue Kunden anzieht, ab CHF 990."}
          </p>
        </div>
        <div className="card">
          <h2>Was ist im günstigen Website-Paket enthalten?</h2>
          <ul>
            <li>
              <strong>Professionelles Design:</strong>
              {" Individuelles Layout, das zu Ihrer Marke passt, kein Template-Einheitsbrei."}
            </li>
            <li>
              <strong>Der passende Umfang:</strong>
              {` Eine Seite als Landingpage oder Onepager, bis zu 5 Unterseiten als Firmenwebsite (ab CHF ${entryPrice('business')}).`}
            </li>
            <li>
              <strong>Mobile-First Entwicklung:</strong>
              {" Perfekt auf Smartphone, Tablet und Desktop."}
            </li>
            <li>
              <strong>Kontaktformular:</strong>
              {" Ihre Kunden können Sie direkt über die Website kontaktieren."}
            </li>
            <li>
              <strong>Google Maps Einbindung:</strong>
              {" Ihr Standort in Zürich wird direkt sichtbar."}
            </li>
            <li>
              <strong>SEO-Grundlagen:</strong>
              {" Saubere Struktur, Meta-Tags, schnelle Ladezeiten und die Basis für Google-Sichtbarkeit."}
            </li>
            <li>
              <strong>Strukturierte Daten:</strong>
              {" Damit Google Ihr Unternehmen und Ihre Angaben richtig zuordnet."}
            </li>
          </ul>
        </div>
        <div className="card">
          <h2>Günstig vs. Billig, der Unterschied</h2>
          <p>
            Billig-Websites aus Website-Baukästen oder Offshore-Agenturen sehen oft zunächst gut aus, bringen aber Probleme mit sich:
          </p>
          <ul>
            <li>Langsame Ladezeiten, die Google-Rankings zerstören</li>
            <li>Kein richtiges SEO, Sie werden nicht gefunden</li>
            <li>{"Template-Design, das wie 1'000 andere Seiten aussieht"}</li>
            <li>Kein Support, wenn etwas nicht funktioniert</li>
            <li>Versteckte monatliche Kosten, die sich summieren</li>
          </ul>
          <p>
            Bei Sin Digital erhalten Sie ein professionelles Ergebnis zu einem fairen Preis, mit persönlicher Betreuung, echtem SEO und einem Design, das Ihre Zielgruppe in Zürich anspricht.
          </p>
        </div>
        <div className="card">
          <h2>Für wen passt eine günstige Website in Zürich?</h2>
          <p>Eine günstige Website von Sin Digital ist ideal für:</p>
          <ul>
            <li>
              <strong>Gründer und Startups:</strong>
              {" Die einen professionellen Webauftritt brauchen, aber mit einem überschaubaren Budget starten."}
            </li>
            <li>
              <strong>Lokale Dienstleister:</strong>
              {" Coiffeure, Reinigungsfirmen, Handwerker, die online gefunden werden wollen."}
            </li>
            <li>
              <strong>Gastronomiebetriebe:</strong>
              {" Restaurants, Cafés und Bars, die Speisekarte und Öffnungszeiten online präsentieren möchten."}
            </li>
            <li>
              <strong>Freiberufler:</strong>
              {" Fotografen, Berater, Therapeuten, die eine einfache aber professionelle Visitenkarte im Web brauchen."}
            </li>
            <li>
              <strong>KMU in Zürich:</strong>
              {" Die ihren veralteten Webauftritt modernisieren möchten, ohne ein Vermögen auszugeben."}
            </li>
          </ul>
        </div>
        <div className="card">
          <h2>Upgrade-Möglichkeiten</h2>
          <p>Die günstige Website ist nur der Anfang. Wenn Ihr Unternehmen wächst, wächst Ihre Website mit:</p>
          {siteTypes.filter((type) => type.id !== 'landingpage').map((type) => (
            <Fragment key={type.id}>
              <h3>{`${konfigurator.siteTypes[type.id].name}, ab CHF ${chf(type.priceFrom)}`}</h3>
              <p>{konfigurator.siteTypes[type.id].desc}</p>
            </Fragment>
          ))}
          <h3>Partner-Betreuung, ab CHF 39/Monat</h3>
          <p>Hosting, Sicherheitsupdates, Backups und laufende Änderungen.</p>
          <p>
            <a href={configuratorPath('de')}>Projekt im Konfigurator zusammenstellen</a>
          </p>
        </div>
        <div className="card">
          <h2>Häufige Fragen zu günstigen Websites in Zürich</h2>
          <h3>Kann ich später von der Landingpage auf eine Firmenwebsite erweitern?</h3>
          <p>Ja. Alle Websites von Sin Digital sind modular aufgebaut und können jederzeit erweitert werden.</p>
          <h3>Gibt es versteckte Kosten?</h3>
          <p>
            Nein. Der Einstiegspreis ab CHF 990 ist einmalig und deckt Design, Entwicklung und SEO-Basis ab, den Festpreis erhalten Sie mit dem Angebot. Domain und andere Drittanbieter-Kosten weisen wir im Angebot separat aus. Hosting und Wartung sind optional, ab CHF 39 / Monat: <a href="/wartung/">Wartungspläne</a>.
          </p>
          <h3>Wie schnell ist meine günstige Website online?</h3>
          <p>{`Je nach Seitentyp: ${weeksText(konfigurator.siteTypes)}. Verbindlich ist die Frist im Angebot.`}</p>
        </div>
        <div className="card">
          <h2>Weitere Leistungen</h2>
          <div className="internal-links">
            <a href="/">Digitalagentur Zürich</a>
            {' '}
            <a href="webdesign-zuerich.html">Webdesign Zürich</a>
            {' '}
            <a href="website-zuerich.html">Website Zürich erstellen lassen</a>
            {' '}
            <a href="seo-agentur-zuerich.html">SEO Agentur Zürich</a>
            {' '}
            <a href="webentwicklung-zuerich.html">Webentwicklung Zürich</a>
            {' '}
            <a href="/#projects">Alle Leistungen</a>
            {' '}
            <a href="/#contact">Jetzt anfragen</a>
          </div>
        </div>
        <div className="cta-box">
          <h2>Günstige Website in Zürich anfragen</h2>
          <p>
            Kontaktieren Sie Sin Digital und erhalten Sie eine unverbindliche Offerte für Ihre professionelle Website ab CHF 990.
          </p>
          <a className="btn" href="/#contact">Unverbindliche Offerte anfragen</a>
        </div>
      </main>
    </>
  )
}
