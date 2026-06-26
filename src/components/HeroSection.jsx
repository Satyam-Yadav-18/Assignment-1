import { Link } from 'react-router-dom'

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-eyebrow">🚀 The Future of Learning</div>

        <h1 className="hero-headline">
          Master <em>in-demand</em> skills faster than ever
        </h1>

        <p className="hero-sub">
          SkillPath combines expert-curated courses, real project challenges, and
          a supportive community to take you from beginner to job-ready.
        </p>

        <div className="hero-ctas">
          <Link to="/contact" className="btn-primary">Get started free</Link>
          <Link to="/about"   className="btn-outline">Learn more</Link>
        </div>
      </div>
    </section>
  )
}
