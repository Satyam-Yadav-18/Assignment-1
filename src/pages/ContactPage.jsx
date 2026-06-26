import { useState } from 'react'

const contactInfo = [
  { icon: '📧', label: 'Email',  value: 'hello@skillpath.in' },
  { icon: '📞', label: 'Phone',  value: '+91 98765 43210' },
  { icon: '📍', label: 'Office', value: 'Sector 63, Noida, UP 201301' },
  { icon: '🕐', label: 'Hours',  value: 'Mon–Fri, 9 AM – 6 PM IST' },
]

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors]     = useState({})
  const [submitted, setSubmitted] = useState(false)

  // Validate all fields
  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Name is required.'
    if (!form.email.trim())   e.email   = 'Email is required.'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email address.'
    if (!form.subject.trim()) e.subject = 'Subject is required.'
    if (!form.message.trim()) e.message = 'Message is required.'
    return e
  }

  // Controlled input handler
  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    // Clear error for the field being edited
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  // Submit handler — prevents page reload
  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setSubmitted(true)
  }

  return (
    <main>
      {/* Hero */}
      <div className="contact-hero">
        <h1>Contact Us</h1>
        <p>Questions, feedback, or partnership enquiries — we'd love to hear from you.</p>
      </div>

      <div className="contact-layout">
        {/* Contact info column */}
        <div>
          <div className="contact-info-title">Reach out</div>
          {contactInfo.map((item) => (
            <div className="contact-info-item" key={item.label}>
              <span className="contact-info-icon">{item.icon}</span>
              <div>
                <div className="contact-info-label">{item.label}</div>
                <div className="contact-info-value">{item.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Form column */}
        <div className="form-card">
          {submitted ? (
            /* Success message */
            <div className="success-msg">
              <div className="success-icon">✅</div>
              <div className="success-title">Message sent!</div>
              <p className="success-sub">
                Thanks for reaching out. We'll get back to you within 1–2 business days.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-title">Send a message</div>

              {/* Name + Email row */}
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                    className={`form-input${errors.name ? ' error' : ''}`}
                  />
                  {errors.name && <div className="form-error">{errors.name}</div>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@email.com"
                    value={form.email}
                    onChange={handleChange}
                    className={`form-input${errors.email ? ' error' : ''}`}
                  />
                  {errors.email && <div className="form-error">{errors.email}</div>}
                </div>
              </div>

              {/* Subject */}
              <div className="form-group">
                <label className="form-label" htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="What's this about?"
                  value={form.subject}
                  onChange={handleChange}
                  className={`form-input${errors.subject ? ' error' : ''}`}
                />
                {errors.subject && <div className="form-error">{errors.subject}</div>}
              </div>

              {/* Message */}
              <div className="form-group">
                <label className="form-label" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us more…"
                  value={form.message}
                  onChange={handleChange}
                  className={`form-textarea${errors.message ? ' error' : ''}`}
                />
                {errors.message && <div className="form-error">{errors.message}</div>}
              </div>

              <button type="submit" className="form-submit">Send message</button>
            </form>
          )}
        </div>
      </div>
    </main>
  )
}
