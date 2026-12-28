import { useEffect, useState } from 'react'
import { plans } from '../data/maintenance.js'
import { chf } from '../data/pricing.js'
import AnimatedNumber from './AnimatedNumber.jsx'

const PLAN = ['start', 'draft', 'acceptance', 'online']

// Summary of the configurator as a receipt: one line per choice, the project price as the sum,
// the monthly care price apart from it, the schedule. On small screens only the sum stays in a
// bar at the bottom until the request step (`final`) shows the whole receipt. The print styles
// in konfigurator.css leave nothing but this element on the page ("Als PDF speichern").
//
// Only the first and the last week are known, so draft and acceptance carry no week.
export default function Receipt({ t, final, lines, est, weeks, care, timing, next, query }) {
  const [copy, setCopy] = useState(null) // null | 'done' | the link, if copying failed

  // The message belongs to the selection that was copied.
  useEffect(() => setCopy(null), [query])

  async function copyLink() {
    const link = window.location.origin + window.location.pathname + query
    try {
      await navigator.clipboard.writeText(link)
      setCopy('done')
    } catch {
      setCopy(link)
    }
  }

  return (
    <aside className={final ? 'konfig-summary is-final' : 'konfig-summary'} aria-label={t.summary.title}>
      <div className="konfig-receipt-lines">
        <p className="konfig-receipt-head">
          <strong>Sin Digital</strong>
          <span>{t.summary.selection}</span>
        </p>
        <ul>
          {lines.map((line) => (
            <li key={line.id}>
              <span>{line.name}</span>
              <span>{line.priceFrom === null ? t.summary.onRequest : line.priceFrom ? `CHF ${chf(line.priceFrom)}` : t.summary.included}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="konfig-summary-main" aria-live="polite" aria-atomic="true">
        <div className="konfig-total">
          <span className="konfig-total-label">
            {t.receipt.total} <small>({t.receipt.once})</small>
          </span>
          <span className="konfig-price">
            {est.priceFrom === null ? (
              t.summary.onRequest
            ) : (
              <>
                <span className="konfig-from">{t.summary.from}</span> <span className="konfig-currency">CHF</span> <AnimatedNumber value={est.priceFrom} />
              </>
            )}
          </span>
        </div>
        <p className="konfig-meta">{weeks ? `${t.summary.duration} ${weeks}` : t.summary.weeksOnRequest}</p>
        <p className="konfig-care">
          <span>
            {t.configuration.care}: {care.name}
          </span>
          {care.price && <span>{care.price}</span>}
        </p>
      </div>

      <div className="konfig-summary-details">
        {weeks && (
          <div className="konfig-plan">
            <span className="konfig-details-title">{t.plan.label}</span>
            <ol>
              {PLAN.map((id) => (
                <li key={id}>
                  <span>{t.plan[id]}</span>
                  {id === 'start' && <span>{`${t.summary.week} 1`}</span>}
                  {id === 'online' && <span>{`${t.summary.week} ${est.weeks.min === est.weeks.max ? est.weeks.max : `${est.weeks.min} – ${est.weeks.max}`}`}</span>}
                </li>
              ))}
            </ol>
          </div>
        )}
        <p className="konfig-timing">
          {t.configuration.timing}: {timing}
        </p>
        <p className="konfig-offer">{next}</p>
        <ul className="konfig-notes">
          {t.summary.notes.map((note) => (
            <li key={note}>{note.replace('{carePrice}', chf(plans[0].monthly))}</li>
          ))}
        </ul>
        <div className="konfig-actions">
          <button type="button" className="konfig-back" onClick={copyLink}>
            {t.receipt.copy}
          </button>
          <button type="button" className="konfig-back" onClick={() => window.print()}>
            {t.receipt.print}
          </button>
        </div>
        <p className="konfig-copy" role="status">
          {copy === 'done' ? t.receipt.copied : copy && t.receipt.copyFailed}
        </p>
        {copy && copy !== 'done' && <input className="konfig-copy-link" type="text" readOnly value={copy} aria-label={t.receipt.copy} onFocus={(e) => e.target.select()} />}
      </div>
    </aside>
  )
}
