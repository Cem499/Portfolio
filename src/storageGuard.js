// Import before @emailjs/browser. When the browser blocks storage ("block all cookies"), merely
// reading window.localStorage throws. EmailJS reads it while loading, which would take down
// every page with the contact form. Without the property EmailJS runs without storage (it only
// needs it for its optional rate limit), and our own storage code is wrapped in try/catch.
if (typeof window !== 'undefined') {
  try {
    void window.localStorage
  } catch {
    Object.defineProperty(window, 'localStorage', { value: undefined, configurable: true })
  }
}
