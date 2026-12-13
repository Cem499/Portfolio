import useReveal, { revealClass } from '../hooks/useReveal.js'
import ReviewsCarousel from './ReviewsCarousel.jsx'
import SectionHead from './SectionHead.jsx'
import { GOOGLE_REVIEWS_URL } from '../data/reviews.js'

export default function Reviews({ t }) {
  const [headerRef, headerVisible] = useReveal()
  const [sectionRef, sectionVisible] = useReveal()
  const [actionsRef, actionsVisible] = useReveal()

  return (
    <section id="reviews" className="section reviews" aria-labelledby="reviews-heading">
      <div className="container">
        <div ref={headerRef} className={revealClass('reveal', headerVisible)}>
          <SectionHead id="reviews-heading" title={t.reviews.title} intro={t.reviews.intro} />
        </div>

        <section ref={sectionRef} className={revealClass('reviews-section reveal reveal-delay-1', sectionVisible)} aria-label="Kundenbewertungen Sin Digital">
          <ReviewsCarousel reviews={t.reviews.items} />
        </section>
        <div ref={actionsRef} className={revealClass('reviews-actions reveal reveal-delay-2', actionsVisible)}>
          <a className="reviews-google-btn" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">{t.reviews.googleButton}</a>
        </div>
      </div>
    </section>
  )
}
