import { useEffect, useRef, useState } from 'react'
import '../storageGuard.js'
import Promises from './Promises.jsx'
import emailjs from '@emailjs/browser'
import { packageFromHash } from '../data/packages.js'
import { chf } from '../data/pricing.js'
import usePendingSubmit, { valuesFromDom } from '../hooks/usePendingSubmit.js'
import Turnstile from './Turnstile.jsx'

const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
// Address of the contact worker (worker/). Set: the form posts there and the worker checks the
// Turnstile token before it sends the mail. Not set: the form calls EmailJS from the browser.
const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT

// Status box colours and messages are taken over unchanged (messages are German-only on both languages).
const STATUS_BASE = { padding: '1rem 1.25rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.9rem' }
const STATUS_COLORS = {
  success: { background: 'rgba(193, 255, 114, 0.15)', color: '#C1FF72', border: '1px solid rgba(193,255,114,0.5)' },
  error: { background: 'rgba(255, 100, 100, 0.15)', color: '#ff6464', border: '1px solid rgba(255,100,100,0.5)' },
}
const SUCCESS_HIDE_MS = 8000

const EMPTY = { name: '', email: '', subject: '', message: '', privacyConsent: false }

// First three checks of the original, in the original order.
function fieldError(values) {
  if (!values.name.trim() || !values.email.trim() || !values.message.trim()) return 'Bitte fülle alle Pflichtfelder aus (Name, E-Mail, Nachricht).'
  if (!values.privacyConsent) return 'Bitte stimme der Datenschutzerklärung zu.'
  if (values.message.trim().length < 10) return 'Die Nachricht muss mindestens 10 Zeichen lang sein.'
  return null
}

let emailjsReady = false

const BOT_MESSAGE = 'Bitte bestätige, dass du kein Bot bist.'

// Sends through the contact worker. Resolves to null on success, otherwise to the worker's
// error code ('turnstile', 'fields', 'mail', ...).
async function sendViaWorker(payload) {
  const response = await fetch(CONTACT_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
  const result = await response.json().catch(() => ({}))
  return response.ok && result.ok ? null : result.error || 'mail'
}

// The package buttons on the start page link to #contact-<id> (only the care package,
// the website types go to the configurator): subject and message are prefilled for that
// package (texts.prefill), name and email stay as typed.
function prefillFor(f, pkg) {
  if (!pkg || !f.prefill) return null
  const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key])
  const values = { name: pkg.name, price: chf(pkg.monthly) }
  return {
    subject: fill(f.prefill.subject, values),
    message: fill(f.prefill.message, values),
  }
}

// `texts` are the form labels (i18n home.contact.form). `configuration` is the summary the
// project configurator hands over; it goes into its own template field and stays empty for
// normal contact requests. `onSent` runs after a successful send (the configurator then shows
// the next steps in place of the form).
export default function ContactForm({ texts: f, configuration = '', onSent }) {
  // The page is prerendered: start from what a visitor may have typed before hydration.
  const [values, setValues] = useState(() => valuesFromDom('contactForm', EMPTY))
  const [status, setStatus] = useState({ visible: false, message: '', type: null })
  const [sending, setSending] = useState(false)
  const formRef = useRef(null)
  const turnstileRef = useRef(null)
  const hideTimersRef = useRef([])

  useEffect(() => () => hideTimersRef.current.forEach(clearTimeout), [])

  // Applied after hydration and on every hash change, so a package button clicked before
  // React was ready lands as well (the hash is already in the URL by then).
  useEffect(() => {
    const apply = () => {
      const prefill = prefillFor(f, packageFromHash(window.location.hash))
      if (prefill) setValues((v) => ({ ...v, ...prefill }))
    }
    apply()
    window.addEventListener('hashchange', apply)
    return () => window.removeEventListener('hashchange', apply)
  }, [f])

  // A submit from before hydration: field errors show right away, a valid form waits for the Turnstile token.
  const { release } = usePendingSubmit(formRef, {
    canSubmit: () => Boolean(fieldError(values) || turnstileRef.current?.getResponse()),
  })

  function showStatus(message, type) {
    setStatus({ visible: true, message, type })
    if (type === 'success') {
      hideTimersRef.current.push(setTimeout(() => setStatus((s) => ({ ...s, visible: false })), SUCCESS_HIDE_MS))
    }
  }

  function update(e) {
    const { name, type, checked, value } = e.target
    setValues((v) => ({ ...v, [name]: type === 'checkbox' ? checked : value }))
  }

  async function onSubmit(e) {
    e.preventDefault()

    if (!CONTACT_ENDPOINT && !emailjsReady) {
      emailjs.init(EMAILJS_PUBLIC_KEY)
      emailjsReady = true
    }

    const error = fieldError(values)
    if (error) {
      showStatus(error, 'error')
      return
    }

    const cfToken = turnstileRef.current ? turnstileRef.current.getResponse() : ''
    if (!cfToken) {
      showStatus(BOT_MESSAGE, 'error')
      return
    }

    const email = values.email.trim()
    setSending(true)
    try {
      const fields = {
        name: values.name.trim(),
        email,
        subject: values.subject.trim(),
        message: values.message.trim(),
        configuration,
      }
      if (CONTACT_ENDPOINT) {
        const failure = await sendViaWorker({ ...fields, token: cfToken })
        if (failure) {
          // A token is valid once: a new one is needed for the next attempt.
          turnstileRef.current?.reset()
          if (failure === 'turnstile') {
            showStatus(BOT_MESSAGE, 'error')
            return
          }
          throw new Error(`Contact worker: ${failure}`)
        }
      } else {
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, { ...fields, from_email: email, subject: fields.subject || 'Keine Angabe' })
      }

      showStatus('Vielen Dank! Ihre Nachricht wurde erfolgreich gesendet.', 'success')
      setValues(EMPTY)
      turnstileRef.current?.reset()
      onSent?.()
    } catch (error) {
      console.error('Contact form error:', error)
      showStatus('Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.', 'error')
    } finally {
      setSending(false)
    }
  }

  const statusStyle = status.type
    ? { display: status.visible ? 'block' : 'none', ...STATUS_BASE, ...STATUS_COLORS[status.type] }
    : { display: 'none', ...STATUS_BASE }

  return (
    <form ref={formRef} className="contact-form" id="contactForm" noValidate aria-label="Kontaktformular Sin Digital" onSubmit={onSubmit}>
      <div className="form-group">
        <label htmlFor="contact-name">{f.nameLabel}</label>
        {' '}
        <input type="text" id="contact-name" name="name" placeholder={f.namePlaceholder} required autoComplete="name" value={values.name} onChange={update} />
      </div>
      <div className="form-group">
        <label htmlFor="contact-email">{f.emailLabel}</label>
        {' '}
        <input type="email" id="contact-email" name="email" placeholder="Fritz.Muster@gmail.com" required autoComplete="email" value={values.email} onChange={update} />
      </div>
      <div className="form-group">
        <label htmlFor="contact-subject">{f.subjectLabel}</label>
        {' '}
        <input type="text" id="contact-subject" name="subject" placeholder={f.subjectPlaceholder} autoComplete="off" value={values.subject} onChange={update} />
      </div>
      <div className="form-group">
        <label htmlFor="contact-message">{f.messageLabel}</label>
        {' '}
        <textarea id="contact-message" name="message" rows="6" placeholder={f.messagePlaceholder} required value={values.message} onChange={update}></textarea>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginTop: '0.5rem' }}>
        <input type="checkbox" id="privacy-consent" name="privacyConsent" required style={{ accentColor: '#C1FF72', width: '16px', height: '16px', flexShrink: '0', cursor: 'pointer' }} checked={values.privacyConsent} onChange={update} />
        <label htmlFor="privacy-consent" style={{ color: '#9ca3af', fontSize: '0.82rem', lineHeight: '1.6', cursor: 'pointer', margin: '0' }}>
          {f.privacyBefore}<a href="/datenschutz.html" target="_blank" rel="noopener" style={{ color: '#C1FF72', textDecoration: 'underline' }}>{f.privacyLink}</a>{f.privacyAfter}
        </label>
      </div>

      <Turnstile ref={turnstileRef} onToken={release} />

      <div id="form-status" role="alert" aria-live="polite" style={statusStyle}>{status.message}</div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
        <button type="submit" className="btn-primary" style={{ padding: '0.75rem 1.75rem', fontSize: '0.78rem', borderRadius: '6px' }} disabled={sending}>
          {sending ? 'Wird gesendet...' : f.submit}
        </button>
      </div>
      <Promises t={f.promises} />
    </form>
  )
}
