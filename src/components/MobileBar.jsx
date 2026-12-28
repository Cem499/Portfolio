import { configuratorPath, homePath } from '../data/navigation.js'

// Request bar at the bottom of phones. Inline script instead of React, because the project and
// maintenance pages are served without it: the bar shows as soon as none of the areas below is
// on screen, so never over the page head, the contact section, another request box or the footer.
const HIDE_OVER = '#hero, .proj-head, .proj-header, .care-header, .proj-cta, #contact, .site-footer'

const SCRIPT = `(function () {
  var bar = document.getElementById('mobile-bar'), seen = new Set();
  if (!bar || !window.IntersectionObserver) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) { seen[entry.isIntersecting ? 'add' : 'delete'](entry.target); });
    bar.hidden = seen.size > 0;
  });
  document.querySelectorAll('${HIDE_OVER}').forEach(function (el) { observer.observe(el); });
})();`

export default function MobileBar({ lang, shared, isHome = false }) {
  return (
    <>
      <nav id="mobile-bar" className="mobile-bar" aria-label={shared.mobileBar.label} hidden>
        <a className="btn-primary" href={isHome ? '#contact' : `${homePath(lang)}#contact`}>{shared.mobileBar.request}</a>
        <a className="mobile-bar-link" href={configuratorPath(lang)}>{shared.nav.configurator}</a>
      </nav>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
    </>
  )
}
