// Heading of a start page section: one sentence in normal case, optionally with a short
// intro next to it. `as` is the heading level, `id` the target of aria-labelledby.
export default function SectionHead({ id, title, intro, as: Tag = 'h2', className = '' }) {
  return (
    <header className={`sec-head ${className}`.trim()}>
      <Tag id={id} className="sec-title">{title}</Tag>
      {intro && <p className="sec-intro">{intro}</p>}
    </header>
  )
}
