const testimonials = [
  {
    initials: 'AK',
    name: 'Ananya Kumar',
    role: 'Frontend Developer at Razorpay',
    text: 'SkillPath turned six months of confused self-study into a clear three-month path. I landed my first dev role a week after completing the web track.',
    stars: 5,
  },
  {
    initials: 'RV',
    name: 'Rohan Verma',
    role: 'Data Analyst at Flipkart',
    text: 'The project-based approach meant I actually retained what I learned. Employers noticed the difference immediately during interviews.',
    stars: 5,
  },
  {
    initials: 'PS',
    name: 'Priya Sharma',
    role: 'Backend Engineer at Infosys',
    text: "Unlike other platforms, SkillPath's mentors give real, actionable feedback. It felt like having a coach, not just a playlist of videos.",
    stars: 5,
  },
]

export default function TestimonialSection() {
  return (
    <section className="testimonials">
      <div className="section-header">
        <span className="section-label">What learners say</span>
        <h2 className="section-title">Results that speak for themselves</h2>
        <p className="section-sub">
          Join thousands of learners who have transformed their careers with SkillPath.
        </p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((t) => (
          <div className="testimonial-card" key={t.name}>
            <div className="testimonial-stars">{'★'.repeat(t.stars)}</div>
            <p className="testimonial-quote">"{t.text}"</p>
            <div className="testimonial-author">
              <div className="testimonial-avatar">{t.initials}</div>
              <div>
                <div className="testimonial-name">{t.name}</div>
                <div className="testimonial-role">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
