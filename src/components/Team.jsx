import useReveal, { revealClass } from '../hooks/useReveal.js'

// The person behind the agency: portrait next to a short text in the first person.
export default function Team({ t }) {
  const [ref, visible] = useReveal()

  return (
    <section id="team" className="section team2" aria-labelledby="team-heading">
      <div className="container">
        <article ref={ref} className={revealClass('team2-card reveal', visible)} itemScope itemType="https://schema.org/Person">
          <div className="team2-photo">
            <img src="/assets/PortraitCem.webp" alt="Cem Sin, Gründer von Sin Digital Digitalagentur Zürich" loading="lazy" decoding="async" width="600" height="800" itemProp="image" />
          </div>
          <div className="team2-text">
            <h2 id="team-heading" className="sec-title">{t.team.title}</h2>
            <p className="team2-bio">{t.team.bio}</p>
            <p className="team2-name">
              <strong itemProp="name">Cem Sin</strong>
              <span itemProp="jobTitle">{t.team.role}</span>
            </p>
          </div>
        </article>
      </div>
    </section>
  )
}
