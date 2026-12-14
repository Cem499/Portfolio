// The sample website in the hero of the start page: one look per industry. Texts are in
// the i18n files (home.hero.kinds[id]). `accent` colours button, image area and cards,
// `dark` and `serif` change the page of the sample.
export const PREVIEW_KINDS = [
  { id: 'handwerk', accent: '#d9482b' },
  { id: 'salon', accent: '#b07a3c' },
  { id: 'verein', accent: '#1f8a5b' },
  { id: 'marke', accent: '#cdb892', dark: true, serif: true },
]

export const NAME_MAX_LENGTH = 28

const UMLAUTS = { ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss', é: 'e', è: 'e', à: 'a', ç: 'c' }

// "Müller & Söhne AG" -> "mueller-soehne-ag", used for the address in the sample's browser bar.
export function previewDomain(name) {
  const slug = name
    .toLowerCase()
    .replace(/[äöüßéèàç]/g, (char) => UMLAUTS[char])
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return `www.${slug || 'ihre-firma'}.ch`
}
