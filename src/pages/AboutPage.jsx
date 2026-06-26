import { Link } from 'react-router-dom'

const stats = [
  { num: '50K+', label: 'Active learners' },
  { num: '94%',  label: 'Job placement rate' },
  { num: '120+', label: 'Industry mentors' },
]

const values = [
  {
    icon: '🎯',
    title: 'Outcome-first',
    text: 'Every decision we make starts with the question: does this help learners get jobs?',
  },
  {
    icon: '🔍',
    title: 'Radical transparency',
    text: 'We publish our job placement rates, salary data, and completion numbers — no spin.',
  },
  {
    icon: '🤝',
    title: 'Learner respect',
    text: 'We design for adults with real lives. Flexible, async, and self-paced where it counts.',
  },
  {
    icon: '📈',
    title: 'Continuous improvement',
    text: 'Our curriculum is reviewed quarterly with input from hiring managers and alumni.',
  },
]

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <div className="about-hero">
        <h1>About SkillPath</h1>
        <p>
          We're on a mission to make world-class tech education accessible to
          every ambitious learner — regardless of background.
        </p>
      </div>

      <div className="about-content">
        {/* Stats */}
        <div className="about-stat-grid">
          {stats.map((s) => (
            <div className="about-stat" key={s.label}>
              <div className="about-stat-num">{s.num}</div>
              <div className="about-stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Story + Approach */}
        <div className="about-grid">
          <div>
            <div className="about-section-title">Our story</div>
            <p className="about-text">
              SkillPath was founded in 2022 by a group of engineers who noticed a gap
              between what online courses taught and what real jobs required. We set
              out to build a platform where every lesson has a direct line to a career
              outcome. Today we partner with over 200 companies to ensure our
              curriculum stays current and relevant.
            </p>
          </div>
          <div>
            <div className="about-section-title">Our approach</div>
            <p className="about-text">
              We believe learning by doing is the fastest path to competence. Every
              SkillPath course pairs conceptual lessons with real project work, mentor
              feedback loops, and cohort-based accountability. You don't just watch —
              you build, get reviewed, and iterate.
            </p>
          </div>

          {/* Values — full width row */}
          <div className="about-grid-full">
            <div className="about-section-title">Our values</div>
            <div className="about-values">
              {values.map((v) => (
                <div className="about-value-card" key={v.title}>
                  <div className="about-value-icon">{v.icon}</div>
                  <div className="about-value-title">{v.title}</div>
                  <p className="about-value-text">{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="about-cta">
          <Link to="/contact" className="btn-primary">Get in touch</Link>
        </div>
      </div>
    </main>
  )
}
