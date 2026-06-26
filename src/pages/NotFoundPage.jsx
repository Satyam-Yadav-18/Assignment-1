import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="notfound">
      <div className="notfound-inner">
        <div className="notfound-num">
          4<span>0</span>4
        </div>
        <div className="notfound-title">Page not found</div>
        <p className="notfound-sub">
          The page you're looking for doesn't exist or has been moved.
          Let's get you back on track.
        </p>
        <Link to="/" className="btn-primary">Back to Home</Link>
      </div>
    </div>
  )
}
