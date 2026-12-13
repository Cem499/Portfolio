import { useState } from 'react'
import useReveal, { revealClass } from '../hooks/useReveal.js'
import SectionHead from './SectionHead.jsx'

// Accordion: at most one answer open; clicking the open one closes it.
export default function Faq({ t }) {
  const [openId, setOpenId] = useState(null)
  const [headerRef, headerVisible] = useReveal()
  const [listRef, listVisible] = useReveal()

  return (
    <section id="faq" className="section faq" aria-label="Häufige Fragen zu Webdesign und Sin Digital" aria-labelledby="faq-heading">
      <div className="container">
        <div ref={headerRef} className={revealClass('reveal', headerVisible)}>
          <SectionHead id="faq-heading" title={t.faq.title} intro={t.faq.intro} />
        </div>

        <div ref={listRef} className={revealClass('faq-list reveal reveal-delay-1', listVisible)} role="list">
          {t.faq.items.map((item) => {
            const active = openId === item.id
            return (
              <div key={item.id} className={active ? 'faq-item active' : 'faq-item'} role="listitem">
                <button
                  className="faq-question"
                  aria-expanded={active ? 'true' : 'false'}
                  aria-controls={`faq-answer-${item.id}`}
                  id={`faq-btn-${item.id}`}
                  onClick={() => setOpenId(active ? null : item.id)}
                >
                  <span role="heading" aria-level="3">{item.question}</span>
                  <span className="faq-icon" aria-hidden="true">+</span>
                </button>
                <div className="faq-answer" id={`faq-answer-${item.id}`} role="region" aria-labelledby={`faq-btn-${item.id}`}>
                  <p>{item.answer}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
