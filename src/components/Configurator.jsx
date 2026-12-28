import { useEffect, useMemo, useRef, useState } from 'react'
import { fromQuery, guideQuestions, loadSelection, saveSelection, suggestType, toQuery } from '../data/configuration.js'
import { planById, plans } from '../data/maintenance.js'
import { DEFAULTS, LANGUAGE_COUNTS, chf, estimate, features as featureList, pagesFor, priceLines, siteTypes, tiersFor, timings } from '../data/pricing.js'
import usePendingSubmit, { valuesFromDom } from '../hooks/usePendingSubmit.js'
import AnimatedNumber from './AnimatedNumber.jsx'
import ContactForm from './ContactForm.jsx'
import Receipt from './Receipt.jsx'

const STEPS = ['type', 'scope', 'features', 'care', 'timing', 'request']
const REQUEST = STEPS.length
const LAST_CHOICE = REQUEST - 1

// "ab CHF 2'490", or "nach Gespräch" without a figure.
const fromText = (t, priceFrom) => (priceFrom === null ? t.summary.onRequest : `${t.summary.from} CHF ${chf(priceFrom)}`)

function weeksText(t, min, max) {
  const n = min === max ? String(min) : `${min} – ${max}`
  return `${n} ${max === 1 ? t.summary.week : t.summary.weeks}`
}

// What happens after the enquiry: the fixed-price offer within 24 hours, or without a figure
// a call within 24 hours and the fixed price after it.
const nextStepText = (t, est) => (est.priceFrom === null ? t.summary.firstCall : t.summary.offer)

// "3 – 5 Wochen", or "Zeitrahmen nach Gespräch" without weeks.
const durationText = (t, weeks) => (weeks ? weeksText(t, weeks.min, weeks.max) : t.summary.weeksOnRequest)

// Note of a scope or feature tile: "ab CHF 790 · +1 Woche", "nach Gespräch", "inbegriffen".
// Empty for a type that is settled in a conversation as a whole.
function surchargeText(t, siteTypeId, item) {
  if (siteTypes.find((type) => type.id === siteTypeId).onRequest) return ''
  if (item.onRequest) return t.summary.onRequest
  if (!item.priceFrom) return t.summary.included
  const { min, max } = typeof item.weeks === 'number' ? { min: item.weeks, max: item.weeks } : item.weeks
  const weeks = max ? ` · +${min === max ? min : `${min}–${max}`} ${max === 1 ? t.summary.week : t.summary.weeks}` : ''
  return `${fromText(t, item.priceFrom)}${weeks}${item.perLanguage ? `, ${t.summary.perLanguage}` : ''}`
}

// "Mehrsprachig (2 zusätzliche Sprachen)"
function featureName(t, state, id) {
  if (id !== 'multilingual') return t.features[id].name
  const n = Number(state.languages) || 1
  return `${t.features[id].name} (${n} ${n === 1 ? t.languages.one : t.languages.many})`
}

const careName = (t, careTexts, id) => (id === 'none' ? t.care.none.name : careTexts[id].name)
const carePrice = (t, id) => `CHF ${chf(planById(id).monthly)} ${t.care.perMonth}`

// "So schnell wie möglich", or for an individual date "15. Januar 2027" ("Datum offen" while
// empty). The date is parsed as a local date (no time zone shift).
function timingText(t, state) {
  if (state.timing !== 'date') return (t.timings[state.timing] || t.timings[DEFAULTS.timing]).name
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(state.start || '')
  if (!match) return t.configuration.startOpen
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
  return new Intl.DateTimeFormat(t.dateLocale, { day: 'numeric', month: 'long', year: 'numeric' }).format(date)
}

// Plain-text summary that travels with the enquiry (EmailJS field "configuration").
function configurationText(t, careTexts, state, est) {
  const lines = [
    [t.configuration.type, t.siteTypes[state.siteType].name],
    [t.configuration.scope, t.pageTiers[state.pages].name],
    [t.configuration.features, state.features.map((id) => featureName(t, state, id)).join(', ') || t.configuration.none],
    [t.configuration.care, careName(t, careTexts, state.care) + (state.care === 'none' ? '' : `, ${carePrice(t, state.care)}`)],
    [t.configuration.timing, timingText(t, state)],
    [t.configuration.price, fromText(t, est.priceFrom)],
    [t.configuration.weeks, durationText(t, est.weeks)],
    [t.configuration.next, nextStepText(t, est)],
  ]
  return lines.map(([label, value]) => `${label}: ${value}`).join('\n')
}

// "Mehr als eine Seite? Dann passt die {business}." with the site type name as a button.
function hintWithLink(text, label, onClick) {
  const [before, after] = text.split('{business}')
  if (after === undefined) return text
  return (
    <>
      {before}
      <button type="button" className="konfig-link" onClick={onClick}>
        {label}
      </button>
      {after}
    </>
  )
}

function Tile({ type, name, value, checked, onChange, title, desc, price, note }) {
  return (
    <label className={checked ? 'konfig-tile is-selected' : 'konfig-tile'}>
      <input type={type} name={name} value={value} checked={checked} onChange={onChange} />
      <span className="konfig-tile-name">{title}</span>
      {desc && <span className="konfig-tile-desc">{desc}</span>}
      {(price || note) && (
        <span className="konfig-tile-price">
          {price}
          {price && note ? ' · ' : ''}
          {note}
        </span>
      )}
    </label>
  )
}

// Five choices (site type, scope, features, care, desired start) with a receipt that adds up
// price and weeks, then the contact form with the configuration attached; the fixed price
// comes with the offer. Step 1 is prerendered; choices made before React is ready stay
// (valuesFromDom) and a "Weiter" pressed early is picked up (usePendingSubmit).
export default function Configurator({ lang, t, careTexts, formTexts }) {
  // Choices made before hydration are read once, but applied only after React is in control:
  // rendering them during hydration would not match the prerendered HTML (summary texts),
  // and React would then rebuild the DOM and lose the form node a pending submit points to.
  const [fromDom] = useState(() => valuesFromDom('configurator', DEFAULTS))
  const [state, setState] = useState(DEFAULTS)
  const [step, setStep] = useState(1)
  // Earliest selectable date for "individual start"; set after hydration (stable prerender).
  const [today, setToday] = useState('')
  const formRef = useRef(null)
  const guideRef = useRef(null)
  const stepRefs = useRef([])
  const moveFocusRef = useRef(false)
  // Guided start: null while closed, otherwise the answers so far ({ goal, amount, growth }).
  const [answers, setAnswers] = useState(null)
  const guideOpen = answers !== null
  const [guideMissing, setGuideMissing] = useState(false)
  const [suggested, setSuggested] = useState(false)
  const [sent, setSent] = useState(false)
  // Only what the visitor changed is stored and written to the address, not what was loaded.
  const changedRef = useRef(false)

  // Where the selection starts: a type picked before hydration, then a link
  // (/konfigurator/?typ=firmenwebsite&pages=…), then the last visit.
  useEffect(() => {
    if (fromDom.siteType !== DEFAULTS.siteType) setState(fromDom)
    else setState(fromQuery(window.location.search) ?? loadSelection() ?? fromDom)
  }, [fromDom])

  // Every change goes to localStorage and into the address, so a reload or a copied address
  // brings back the same selection.
  useEffect(() => {
    if (!changedRef.current) return
    saveSelection(state)
    window.history.replaceState(window.history.state, '', toQuery(state, lang))
  }, [state, lang])

  useEffect(() => {
    const now = new Date()
    const pad = (n) => String(n).padStart(2, '0')
    setToday(`${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`)
  }, [])

  usePendingSubmit(formRef)

  const est = estimate(state)
  const tiers = tiersFor(state.siteType)
  const configText = configurationText(t, careTexts, state, est)
  const requestFormTexts = useMemo(() => ({ ...formTexts, submit: t.request.submit }), [formTexts, t])

  function change(next) {
    changedRef.current = true
    setState((s) => ({ ...s, ...(typeof next === 'function' ? next(s) : next) }))
  }

  function selectType(id) {
    setSuggested(false)
    change((s) => ({ siteType: id, pages: pagesFor(id, s.pages) }))
  }

  function toggleFeature(id) {
    change((s) => ({ features: s.features.includes(id) ? s.features.filter((f) => f !== id) : [...s.features, id] }))
  }

  // Guided start: opened by the link above step 1, closed with a suggested type or without.
  function openGuide() {
    moveFocusRef.current = true
    setGuideMissing(false)
    setAnswers({})
  }

  function closeGuide() {
    moveFocusRef.current = true
    setAnswers(null)
  }

  function finishGuide() {
    const open = guideQuestions.find((q) => !answers[q.id])
    setGuideMissing(Boolean(open))
    if (open) {
      formRef.current.querySelector(`input[name="guide-${open.id}"]`).focus()
      return
    }
    selectType(suggestType(answers))
    setSuggested(true)
    closeGuide()
  }

  function goTo(next) {
    moveFocusRef.current = true
    setStep(next)
  }

  // After a step change: bring the new step into view and move focus to it. The request step
  // starts with the receipt on small screens, so the whole configurator comes into view.
  useEffect(() => {
    if (!moveFocusRef.current) return
    moveFocusRef.current = false
    const el = guideOpen ? guideRef.current : stepRefs.current[step - 1]
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const top = step === REQUEST ? formRef.current : el
    top.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    el.focus({ preventScroll: true })
  }, [step, guideOpen, sent])

  function onSubmit(e) {
    e.preventDefault()
    if (guideOpen) finishGuide()
    else if (step <= LAST_CHOICE) goTo(step + 1)
  }

  function onSent() {
    moveFocusRef.current = true
    setSent(true)
  }

  const stepRef = (index) => (el) => {
    stepRefs.current[index] = el
  }

  const legend = (index, key) => (
    <legend className="konfig-legend">
      <span className="konfig-step-label">
        {t.stepWord} {index + 1} {t.ofWord} {STEPS.length} · {t.steps[key].title}
      </span>
      <span className="konfig-question">{t.steps[key].question}</span>
    </legend>
  )

  return (
    <div className="konfig">
      <form id="configurator" className="konfig-steps" ref={formRef} onSubmit={onSubmit} noValidate autoComplete="off" aria-label={t.label}>
        <ol className="konfig-progress" aria-label={t.stepWord}>
          {STEPS.map((key, i) => {
            const n = i + 1
            const cls = n < step ? 'is-done' : n === step ? 'is-current' : ''
            return (
              <li key={key} className={cls} aria-current={n === step ? 'step' : undefined}>
                <span className="konfig-progress-num">{String(n).padStart(2, '0')}</span>
                <span className="konfig-progress-title">{t.steps[key].title}</span>
              </li>
            )
          })}
        </ol>

        {guideOpen && (
          <div ref={guideRef} className="konfig-step konfig-guide" role="group" aria-labelledby="konfig-guide-title" tabIndex={-1}>
            <h2 id="konfig-guide-title" className="konfig-question">
              {t.guide.title}
            </h2>
            {guideQuestions.map((q) => (
              <fieldset key={q.id} className="konfig-guide-question">
                <legend>{t.guide.questions[q.id].question}</legend>
                <div className="konfig-tiles" data-count={q.options.length}>
                  {q.options.map((option) => (
                    <Tile
                      key={option}
                      type="radio"
                      name={`guide-${q.id}`}
                      value={option}
                      checked={answers[q.id] === option}
                      onChange={() => setAnswers((a) => ({ ...a, [q.id]: option }))}
                      title={t.guide.questions[q.id].options[option]}
                    />
                  ))}
                </div>
              </fieldset>
            ))}
            <p className="konfig-error" role="alert">
              {guideMissing ? t.guide.missing : ''}
            </p>
          </div>
        )}

        <fieldset ref={stepRef(0)} className="konfig-step" hidden={step !== 1 || guideOpen} tabIndex={-1}>
          {legend(0, 'type')}
          <p className="konfig-hint" role="status">
            {suggested ? (
              t.guide.result.replace('{name}', t.siteTypes[state.siteType].name)
            ) : (
              <button type="button" className="konfig-link" onClick={openGuide}>
                {t.guide.open}
              </button>
            )}
          </p>
          <div className="konfig-tiles" data-count={siteTypes.length}>
            {siteTypes.map((type) => (
              <Tile
                key={type.id}
                type="radio"
                name="siteType"
                value={type.id}
                checked={state.siteType === type.id}
                onChange={() => selectType(type.id)}
                title={t.siteTypes[type.id].name}
                desc={t.siteTypes[type.id].desc}
                price={fromText(t, type.priceFrom)}
                note={durationText(t, type.weeks)}
              />
            ))}
          </div>
        </fieldset>

        <fieldset ref={stepRef(1)} className="konfig-step" hidden={step !== 2} tabIndex={-1}>
          {legend(1, 'scope')}
          <div className="konfig-tiles" data-count={tiers.length}>
            {tiers.map((tier) => (
              <Tile
                key={tier.id}
                type="radio"
                name="pages"
                value={tier.id}
                checked={state.pages === tier.id}
                onChange={() => change({ pages: tier.id })}
                title={t.pageTiers[tier.id].name}
                note={surchargeText(t, state.siteType, tier)}
              />
            ))}
          </div>
          {tiers.length === 1 && (
            <p className="konfig-hint">
              {hintWithLink(t.steps.scope.singleHint, t.siteTypes.business.name, () => {
                selectType('business')
                goTo(1)
              })}
            </p>
          )}
        </fieldset>

        <fieldset ref={stepRef(2)} className="konfig-step" hidden={step !== 3} tabIndex={-1}>
          {legend(2, 'features')}
          <p className="konfig-hint">{t.steps.features.hint}</p>
          <div className="konfig-tiles">
            {featureList.map((feature) => (
              <Tile
                key={feature.id}
                type="checkbox"
                name="features"
                value={feature.id}
                checked={state.features.includes(feature.id)}
                onChange={() => toggleFeature(feature.id)}
                title={t.features[feature.id].name}
                desc={t.features[feature.id].desc}
                note={surchargeText(t, state.siteType, feature)}
              />
            ))}
          </div>
          {state.features.includes('multilingual') && (
            <div className="konfig-field">
              <label htmlFor="konfig-languages">{t.languages.label}</label>
              <select
                id="konfig-languages"
                name="languages"
                value={state.languages}
                onChange={(e) => change({ languages: e.target.value })}
              >
                {LANGUAGE_COUNTS.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              <span className="konfig-field-hint">{t.languages.hint}</span>
            </div>
          )}
        </fieldset>

        <fieldset ref={stepRef(3)} className="konfig-step" hidden={step !== 4} tabIndex={-1}>
          {legend(3, 'care')}
          <p className="konfig-hint">{t.steps.care.hint}</p>
          <div className="konfig-tiles" data-count={plans.length + 1}>
            {['none', ...plans.map((plan) => plan.id)].map((id) => (
              <Tile
                key={id}
                type="radio"
                name="care"
                value={id}
                checked={state.care === id}
                onChange={() => change({ care: id })}
                title={careName(t, careTexts, id)}
                desc={id === 'none' ? t.care.none.desc : careTexts[id].summary}
                price={id === 'none' ? null : carePrice(t, id)}
              />
            ))}
          </div>
        </fieldset>

        <fieldset ref={stepRef(4)} className="konfig-step" hidden={step !== 5} tabIndex={-1}>
          {legend(4, 'timing')}
          <p className="konfig-hint">{t.steps.timing.hint}</p>
          <div className="konfig-tiles" data-count={timings.length}>
            {timings.map((timing) => (
              <Tile
                key={timing.id}
                type="radio"
                name="timing"
                value={timing.id}
                checked={state.timing === timing.id}
                onChange={() => change({ timing: timing.id })}
                title={t.timings[timing.id].name}
                desc={t.timings[timing.id].desc}
              />
            ))}
          </div>
          {state.timing === 'date' && (
            <div className="konfig-field">
              <label htmlFor="konfig-start">{t.start.label}</label>
              <input
                id="konfig-start"
                type="date"
                name="start"
                value={state.start}
                min={today || undefined}
                aria-describedby="konfig-start-hint"
                onChange={(e) => change({ start: e.target.value })}
              />
              <span id="konfig-start-hint" className="konfig-field-hint">
                {t.start.hint}
              </span>
            </div>
          )}
        </fieldset>

        {step <= LAST_CHOICE && (
          <div className="konfig-nav">
            {(step > 1 || guideOpen) && (
              <button type="button" className="konfig-back" onClick={() => (guideOpen ? closeGuide() : goTo(step - 1))}>
                {guideOpen ? t.guide.cancel : t.back}
              </button>
            )}
            <button type="submit" className="btn-primary konfig-next">
              {guideOpen ? t.guide.submit : step === LAST_CHOICE ? t.toRequest : t.next}
            </button>
          </div>
        )}
      </form>

      {step === REQUEST && !sent && (
        <section ref={stepRef(REQUEST - 1)} className="konfig-request" tabIndex={-1} aria-labelledby="konfig-request-title">
          <span className="konfig-step-label">
            {t.stepWord} {REQUEST} {t.ofWord} {STEPS.length} · {t.steps.request.title}
          </span>
          <h2 id="konfig-request-title" className="konfig-question">
            {t.request.title}
          </h2>
          <p className="konfig-hint">{`${t.request.text} ${nextStepText(t, est)}`}</p>
          <ContactForm texts={requestFormTexts} configuration={configText} onSent={onSent} />
          <button type="button" className="konfig-back" onClick={() => goTo(LAST_CHOICE)}>
            {t.back}
          </button>
        </section>
      )}

      {sent && (
        <section ref={stepRef(REQUEST - 1)} className="konfig-request konfig-sent" tabIndex={-1} aria-labelledby="konfig-sent-title">
          <p className="konfig-thanks">{t.sent.thanks}</p>
          <h2 id="konfig-sent-title" className="konfig-question">
            {t.sent.title}
          </h2>
          <ol>
            {['reply', ...(est.priceFrom === null ? ['call'] : []), 'offer', 'start'].map((id) => (
              <li key={id}>
                <strong>{t.sent.steps[id].name}</strong>
                <span>{t.sent.steps[id].desc}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      <Receipt
        t={t}
        final={step === REQUEST}
        lines={priceLines(state).map((line, i) => ({ ...line, name: i === 0 ? t.siteTypes[line.id].name : i === 1 ? t.pageTiers[line.id].name : featureName(t, state, line.id) }))}
        est={est}
        weeks={est.weeks && weeksText(t, est.weeks.min, est.weeks.max)}
        care={{ name: careName(t, careTexts, state.care), price: state.care === 'none' ? null : carePrice(t, state.care) }}
        timing={timingText(t, state)}
        next={nextStepText(t, est)}
        query={toQuery(state, lang)}
      />
    </div>
  )
}
