import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { SITE, pages, staticRoutes } from './src/data/pages.js'
import { shared as deShared } from './src/i18n/de.js'
import { shared as enShared } from './src/i18n/en.js'

// Pages marked `js: false` in src/data/pages.js are prerendered and shipped as plain
// HTML + CSS (no React bundle, no hydration). Only in the build: the dev server has no
// stylesheet links, Vite delivers a page's CSS through the client, so dev keeps it.
const STATIC_ROUTES = new Set(staticRoutes())

const HOME_ROUTES = new Set(['/', '/en/'])
const OUT_DIR = path.resolve('dist')

const langOf = (route) => (route.startsWith('/en/') ? 'en' : 'de')
const sharedTexts = { de: deShared, en: enShared }

// Runs before anything renders on "/": the old ?lang=en URL moves to /en/,
// ?lang=de is dropped because "/" is German anyway.
const LANG_REDIRECT = `<script>(function () { var p = new URLSearchParams(location.search), l = p.get('lang'); if (l === 'en') { location.replace('/en/' + location.hash); } else if (l === 'de') { p.delete('lang'); var q = p.toString(); history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + location.hash); } })();</script>`

// Mobile menu of the pages without React, same states as SiteHeader and MobileMenu.
const STATIC_MENU = `<script>(function () {
  var button = document.getElementById('hamburger'), menu = document.getElementById('mobile-menu');
  if (!button || !menu) return;
  function set(open) {
    button.classList.toggle('open', open);
    button.setAttribute('aria-expanded', open);
    menu.classList.toggle('open', open);
    menu.setAttribute('aria-hidden', !open);
    menu.toggleAttribute('inert', !open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  button.addEventListener('click', function () { set(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
})();</script>`

// Inline loader for the client bundle: waits for "load" and the first paint.
// Until React has taken over, a form submit must not fall back to a native GET request
// (it would put the form fields into the URL). Instead the submit is remembered, a short
// hint is shown (outside the React root) and React is loaded right away; the form then
// sends itself through usePendingSubmit (src/hooks/usePendingSubmit.js).
function hydrateAfterPaint(src, hint) {
  return `(function () {
  var started = false;
  function start() { if (started) return; started = true; var s = document.createElement('script'); s.type = 'module'; s.crossOrigin = ''; s.src = '${src}'; document.head.appendChild(s); }
  document.addEventListener('submit', function (e) {
    if (window.__VITE_REACT_SSG_CONTEXT__) return;
    e.preventDefault();
    if (window.__pendingSubmit) return;
    window.__pendingSubmit = e.target;
    var hint = document.createElement('div');
    hint.id = 'pending-submit-hint';
    hint.setAttribute('role', 'status');
    hint.textContent = ${JSON.stringify(hint)};
    hint.style.cssText = 'position:fixed;left:50%;bottom:1.5rem;transform:translateX(-50%);z-index:10000;max-width:calc(100% - 2rem);padding:1rem 1.25rem;border-radius:8px;font-size:0.9rem;background:#121212;color:#C1FF72;border:1px solid rgba(193,255,114,0.5);box-shadow:0 10px 26px rgba(0,0,0,0.4);';
    document.body.appendChild(hint);
    start();
  }, true);
  function afterPaint() {
    try { new PerformanceObserver(function (list, observer) { observer.disconnect(); setTimeout(start, 0); }).observe({ type: 'paint', buffered: true }); }
    catch (e) { setTimeout(start, 0); }
  }
  if (document.readyState === 'complete') afterPaint(); else addEventListener('load', afterPaint);
})();`
}

// Inline <style> of / and /en/: the original critical CSS plus the rules for the
// language links, the before/after slider and the start page additions (process timeline,
// hero line, references), kept inline
// so the home page still loads a single stylesheet.
const INLINE_HOME_CSS = ['critical.css', 'lang-switch.css', 'before-after.css', 'home.css']
function readInlineHomeCss() {
  return INLINE_HOME_CSS.map((file) => fs.readFileSync(path.resolve('src/styles', file), 'utf8')).join('\n')
}

// Dev server only. vite-react-ssg links a route's CSS in the dev HTML only for .ts/.tsx
// modules, so these .jsx pages would paint unstyled until the client injects the CSS (and a
// #hash would scroll on the unstyled layout). Find the page module behind the matched route
// (its lazy() source names it) and link the stylesheets it imports, in import order like the
// build. Vite serves /src/styles/*.css as plain CSS for <link> requests.
function devStylesheets(pathname, routes = []) {
  const route = routes.find((r) => r.path && new RegExp(`^${r.path.replace(/\/$/, '/?').replace(/:[^/]+/g, '[^/]+')}$`).test(pathname))
  const page = route && /pages\/(\w+)\.jsx/.exec(String(route.lazy))?.[1]
  if (!page) return ''
  const source = fs.readFileSync(path.resolve('src/pages', `${page}.jsx`), 'utf8')
  const files = [...source.matchAll(/'\.\.\/styles\/([\w-]+\.css)'/g)].map((m) => m[1])
  const inlined = HOME_ROUTES.has(pathname) ? INLINE_HOME_CSS : []
  return files
    .filter((file) => !inlined.includes(file))
    .map((file) => `<link rel="stylesheet" href="/src/styles/${file}">`)
    .join('')
}

function postProcess(route, html, { dev = false, routes } = {}) {
  // Helmet tags are inserted right after <head>; move charset/viewport (and the
  // redirect) back to the very top like in the original pages.
  const top = []
  html = html.replace(/<meta charset="UTF-8">\s*/, (m) => {
    top.push(m.trim())
    return ''
  })
  html = html.replace(/<meta name="viewport"[^>]*>\s*/, (m) => {
    top.push(m.trim())
    return ''
  })
  if (route === '/') top.push(LANG_REDIRECT)
  html = html.replace('<head>', `<head>${top.join('')}`)

  // Stylesheets in the original cascade order: global.css (= styles.min.css) first, then
  // the page's own styles. Chunk order from Vite would put the page CSS first.
  // No crossorigin on same-origin CSS: Chrome would fetch it over a separate connection.
  const sheets = []
  html = html.replace(/<link rel="stylesheet"[^>]*>\s*/g, (m) => {
    sheets.push(m.trim().replace(' crossorigin=""', ''))
    return ''
  })
  sheets.sort((a, b) => Number(!a.includes('/global-')) - Number(!b.includes('/global-')))
  // The original home page preloaded its stylesheet right before the <link>.
  if (HOME_ROUTES.has(route) && sheets.length) {
    sheets.unshift(sheets[0].replace('rel="stylesheet"', 'rel="preload"').replace('>', ' as="style">'))
  }
  html = html.replace('</head>', `${sheets.join('')}</head>`)

  // Subpages: the page's own stylesheets are small, inline them so only the shared
  // global.css stays a render-blocking request.
  if (!HOME_ROUTES.has(route)) {
    html = html.replace(/<link rel="stylesheet" href="(\/static\/(?!global-)[^"]+\.css)">/g, (_, href) => `<style>${fs.readFileSync(path.join(OUT_DIR, href), 'utf8')}</style>`)
  }

  if (dev) html = html.replace('</head>', `${devStylesheets(route, routes)}</head>`)

  // Critical inline style of the home page, after the stylesheet links (same cascade order as before).
  if (HOME_ROUTES.has(route)) {
    html = html.replace('</head>', `<style>\n${readInlineHomeCss()}\n</style></head>`)
  }

  const noJs = STATIC_ROUTES.has(route) && !dev

  if (!noJs) {
    // The prerendered HTML is complete; the React bundle only adds interactivity (hydration).
    // Start it once the page has loaded and painted, so loading and hydrating React never
    // delays the first render (the original site also started its carousel on "load").
    const entry = html.match(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>\s*/)
    html = html
      .replace(entry[0], '')
      .replace(/<link rel="modulepreload"[^>]*>\s*/g, '')
      .replace('</head>', `<script>${hydrateAfterPaint(entry[1], sharedTexts[langOf(route)].pendingSubmitHint)}</script></head>`)
  }

  if (noJs) {
    html = html
      .replace(/<script type="module"[^>]*><\/script>\s*/g, '')
      .replace(/<link rel="modulepreload"[^>]*>\s*/g, '')
      .replace(/<script>window\.__staticRouterHydrationData[\s\S]*?<\/script>/, '')
      .replace(/\s*<script>\/\* SCRIPT_COMMENT_PLACEHOLDER \*\/<\/script>/, '')
      .replace(/ data-rh="true"/g, '')
    // Unwrap the React root container, the original body had no wrapper.
    const open = html.match(/<div id="root"[^>]*>/)
    const close = html.lastIndexOf('</div>', html.indexOf('</body>'))
    html = html.slice(0, open.index) + html.slice(open.index + open[0].length, close) + html.slice(close + '</div>'.length)
    if (html.includes('id="hamburger"')) html = html.replace('</body>', () => `${STATIC_MENU}</body>`)
  }
  return html
}

// sitemap.xml from src/data/pages.js: pages with an English version get a DE and an EN
// entry that both list the same alternates; German-only pages point to themselves;
// noindex pages carry no alternates.
function sitemapXml() {
  const entry = (loc, page, alternates) => [
    '  <url>',
    `    <loc>${SITE}${loc}</loc>`,
    ...alternates.map(([hreflang, href]) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${SITE}${href}"/>`),
    `    <lastmod>${page.lastmod}</lastmod>`,
    `    <changefreq>${page.changefreq}</changefreq>`,
    `    <priority>${page.priority}</priority>`,
    '  </url>',
  ].join('\n')

  const entries = []
  for (const page of pages) {
    if (page.sitemap === false) continue
    let alternates = []
    if (page.en) alternates = [['de-CH', page.de], ['en', page.en], ['x-default', page.de]]
    else if (!page.noindex) alternates = [['de-CH', page.de], ['x-default', page.de]]
    entries.push(entry(page.de, page, alternates))
    if (page.en) entries.push(entry(page.en, page, alternates))
  }
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<?xml-stylesheet type="text/xsl" href="sitemap-style.xsl"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n')
}

function finish(outDir) {
  const out = path.resolve(outDir)
  fs.writeFileSync(path.join(out, 'sitemap.xml'), sitemapXml())
  // Routes ending in .html come out as foo.html.html in "flat" mode.
  for (const file of fs.readdirSync(out)) {
    if (file.endsWith('.html.html')) fs.renameSync(path.join(out, file), path.join(out, file.slice(0, -5)))
  }
  // No route uses loaders; drop the generated loader data and build manifests.
  for (const file of fs.readdirSync(out)) {
    if (file.startsWith('static-loader-data')) fs.rmSync(path.join(out, file), { recursive: true, force: true })
  }
  fs.rmSync(path.join(out, '.vite'), { recursive: true, force: true })
}

export default defineConfig(({ command }) => ({
  plugins: [react()],
  build: {
    // public/assets holds the original images, keep Vite's hashed files apart.
    assetsDir: 'static',
    // Ship the CSS exactly as written: global.css already is the original styles.min.css,
    // and re-minifying it rewrites some declarations.
    cssMinify: false,
  },
  ssgOptions: {
    dirStyle: 'flat',
    beastiesOptions: false,
    // In dev the route is the request URL (may carry a query string) and appCtx has the routes.
    onPageRendered: (route, html, appCtx) => postProcess(route.split('?')[0], html, { dev: command === 'serve', routes: appCtx?.routes }),
    onFinished: finish,
  },
}))
