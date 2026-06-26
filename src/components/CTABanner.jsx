import { Link } from 'react-router-dom'

export default function CTABanner() {
  return (
    <section className="cta-banner">
      <div className="cta-banner-inner">
        <h2>Ready to invest in your future?</h2>
        <p>
          Start your first learning path today. No credit card required for the
          first 30 days.
        </p>
        <Link to="/contact" className="btn-white">Start learning now</Link>
      </div>
    </section>
  )
}
