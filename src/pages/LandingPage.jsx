import HeroSection        from '../components/HeroSection'
import FeatureCard        from '../components/FeatureCard'
import TestimonialSection from '../components/TestimonialSection'
import CTABanner          from '../components/CTABanner'

const features = [
  {
    icon: '🗺️',
    title: 'Structured Learning Paths',
    description:
      'Skip the guesswork. Every track is ordered by experienced engineers so you always know what to learn next.',
  },
  {
    icon: '🛠️',
    title: 'Real-World Projects',
    description:
      'Build portfolio-worthy projects that demonstrate your skills to employers — not just certificates.',
  },
  {
    icon: '🧑‍🏫',
    title: 'Mentor Reviews',
    description:
      'Get line-by-line code feedback from working professionals, not AI-generated hints.',
  },
  {
    icon: '📊',
    title: 'Progress Analytics',
    description:
      'Understand your learning velocity, identify weak spots, and celebrate milestones that matter.',
  },
  {
    icon: '🌐',
    title: 'Community Cohorts',
    description:
      'Learn alongside peers at your level. Accountability and camaraderie built into every track.',
  },
  {
    icon: '🎯',
    title: 'Job-Ready Outcomes',
    description:
      'Every path maps directly to real job descriptions. Know exactly what skills employers are hiring for.',
  },
]

export default function LandingPage() {
  return (
    <main>
      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Feature Cards */}
      <section className="features">
        <div className="section-header">
          <span className="section-label">Why SkillPath</span>
          <h2 className="section-title">Everything you need to go from zero to hired</h2>
          <p className="section-sub">
            We've stripped away the fluff and kept what actually moves the needle
            on career outcomes.
          </p>
        </div>
        <div className="features-grid">
          {features.map((f) => (
            <FeatureCard key={f.title} icon={f.icon} title={f.title} description={f.description} />
          ))}
        </div>
      </section>

      {/* 3. Testimonials */}
      <TestimonialSection />

      {/* 4. CTA Banner */}
      <CTABanner />
    </main>
  )
}
