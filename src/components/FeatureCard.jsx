// Reusable FeatureCard — accepts icon, title, and description as props.

export default function FeatureCard({ icon, title, description }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>
      <div className="feature-title">{title}</div>
      <p className="feature-desc">{description}</p>
    </div>
  )
}
