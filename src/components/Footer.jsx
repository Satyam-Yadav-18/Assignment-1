import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">

        {/* Brand */}
        <div>
          <Link to="/" className="footer-logo">
            Skill<span>Path</span>
          </Link>
          <p className="footer-tagline">
            Accelerating careers through structured, mentor-led learning paths
            tailored to real-world skills.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <div className="footer-col-title">Navigation</div>
          <ul className="footer-nav">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <div className="footer-col-title">Resources</div>
          <ul className="footer-nav">
            <li><a href="#">Documentation</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Community</a></li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <span>© 2025 SkillPath. All rights reserved.</span>
        <span>Privacy · Terms</span>
      </div>
    </footer>
  )
}
