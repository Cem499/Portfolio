// Facts about website builders, only from the providers' own pages. Re-check all of them and
// set `checked` whenever a figure changes. Wix shows its prices in US dollars "for reference
// only", so there is no figure for Wix.
export const builders = {
  checked: '2026-12-28',
  // CHF per month incl. VAT, 12-month term paid in advance.
  jimdo: { from: '24', to: '74.50' },
  sources: [
    { name: 'Wix', topic: 'plans', href: 'https://www.wix.com/plans' },
    { name: 'Wix', topic: 'move', href: 'https://support.wix.com/en/article/exporting-or-embedding-your-wix-site-elsewhere' },
    { name: 'Jimdo', topic: 'plans', href: 'https://www.jimdo.com/de/preise/' },
    { name: 'Jimdo', topic: 'move', href: 'https://support.jimdo.com/hc/en-us/articles/45335229010705-How-do-I-transfer-my-domain-to-a-different-provider' },
  ],
}
