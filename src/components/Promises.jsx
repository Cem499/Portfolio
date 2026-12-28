// Three commitments under the send button (contact section and configurator), each linked to
// the clause of the terms it comes from. A new tab keeps the half-filled form.
const ITEMS = [
  { id: 'price', clause: 'verguetung' },
  { id: 'ownership', clause: 'eigentum' },
  { id: 'care', clause: 'hosting' },
]

export default function Promises({ t }) {
  return (
    <ul className="promises" aria-label={t.label}>
      {ITEMS.map(({ id, clause }) => (
        <li key={id}>
          {t.items[id]}{'\u00a0'}
          <a href={`/agb.html#${clause}`} target="_blank" rel="noopener" aria-label={`${t.link}: ${t.items[id]}`}>{t.link}</a>
        </li>
      ))}
    </ul>
  )
}
