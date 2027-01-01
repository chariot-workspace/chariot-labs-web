import { useState } from 'react'
import { Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    product: 'Autonomous AI Agents',
    message: '',
    website: '',
  })
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const result = await res.json()
      if (!res.ok || !result.ok) throw new Error(result.error)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const resetForm = () => {
    setFormData({ name: '', email: '', product: 'Autonomous AI Agents', message: '', website: '' })
    setStatus('idle')
  }

  return (
    <section id="contact" className="section section-alt">
      <div className="contact-grid">
        <div>
          <div className="section-label">Get in Touch</div>
          <h2 className="section-title">Let's discuss your AI initiative</h2>
          <p className="section-description" style={{ marginBottom: '32px' }}>
            Have a custom AI requirement or want to evaluate an autonomous agent or RAG architecture for your organization? Contact our AI engineering team today.
          </p>

          <div className="contact-info-list">
            <div className="contact-info-item">
              <Mail className="contact-info-icon" size={18} />
              <a href="mailto:admin@chariotlabs.in">admin@chariotlabs.in</a>
            </div>
            <div className="contact-info-item">
              <MapPin className="contact-info-icon" size={18} />
              <span>Noida, Uttar Pradesh, India</span>
            </div>
            <div className="contact-info-item">
              <Clock className="contact-info-icon" size={18} />
              <span>Response within 24 business hours</span>
            </div>
          </div>
        </div>

        <div className="contact-form">
          {status === 'sent' ? (
            <div className="success-toast">
              <div className="success-icon">
                <CheckCircle size={28} className="text-emerald-500" />
              </div>
              <h3 className="card-title" style={{ textAlign: 'center', marginBottom: '8px' }}>
                Thank you for reaching out!
              </h3>
              <p className="card-text" style={{ textAlign: 'center', marginBottom: '20px' }}>
                Your inquiry has been sent. We will reply to <strong>{formData.email}</strong>.
              </p>
              <button type="button" className="btn-secondary" onClick={resetForm}>
                Send another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label className="form-label" htmlFor="contact-name">Full Name</label>
                  <input
                    id="contact-name"
                    maxLength={100}
                    type="text"
                    className="input-field"
                    placeholder="e.g. Rahul Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="form-label" htmlFor="contact-email">Work Email</label>
                  <input
                    id="contact-email"
                    maxLength={200}
                    type="email"
                    className="input-field"
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="form-label" htmlFor="contact-product">AI Capability / Interest</label>
                  <select
                    id="contact-product"
                    className="input-field"
                    value={formData.product}
                    onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                  >
                    <option value="Autonomous AI Agents">Autonomous AI Agents</option>
                    <option value="Enterprise RAG System">Enterprise RAG &amp; Knowledge Search</option>
                    <option value="Computer Vision">Computer Vision &amp; Stream Analytics</option>
                    <option value="Fine-Tuned LLMs">Fine-Tuned Domain LLM</option>
                    <option value="Process Automation">Document &amp; Process Automation</option>
                    <option value="Predictive Analytics">Predictive AI &amp; Decision Engines</option>
                    <option value="Custom AI System">Other Custom AI Project</option>
                  </select>
                </div>

                <div>
                  <label className="form-label" htmlFor="contact-message">Project Details</label>
                  <textarea
                    id="contact-message"
                    maxLength={5000}
                    className="input-field"
                    rows={4}
                    placeholder="Tell us about your data, use case, or what you want your AI system to accomplish..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                  />
                </div>

                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px' }}
                />

                {status === 'error' && (
                  <p className="card-text" role="alert" style={{ color: '#b91c1c' }}>
                    We couldn&apos;t send your inquiry. Please try again, or email{' '}
                    <a href="mailto:admin@chariotlabs.in">admin@chariotlabs.in</a>.
                  </p>
                )}

                <button
                  type="submit"
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                  disabled={status === 'sending'}
                >
                  <span>{status === 'sending' ? 'Sending…' : 'Submit Inquiry'}</span>
                  <Send size={16} />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
