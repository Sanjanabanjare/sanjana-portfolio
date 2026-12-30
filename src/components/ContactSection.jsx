import { useState } from 'react';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const emailAddress = 'Sanjanabanjare2512@gmail.com';
  const [formStatus, setFormStatus] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(emailAddress).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const payload = { name: formData.name.trim(), email: formData.email.trim(), message: formData.message.trim() };
    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;
    setFormStatus('Sending your message…');
    if (endpoint) {
      try {
        const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
        if (!response.ok) throw new Error('Message service returned an error');
        setFormSent(true);
        setFormStatus('Message sent. Thank you for reaching out!');
        setFormData({ name: '', email: '', message: '' });
      } catch {
        setFormStatus('Could not send right now. Your email app can still prepare the message.');
        window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(`Portfolio message from ${payload.name}`)}&body=${encodeURIComponent(`${payload.message}\n\nReply to: ${payload.email}`)}`;
      }
      return;
    }
    setFormStatus('Your email app is opening with the message ready to send.');
    window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(`Portfolio message from ${payload.name}`)}&body=${encodeURIComponent(`${payload.message}\n\nReply to: ${payload.email}`)}`;
  };

  return (
    <section className="portfolio-section contact-section" id="contact">
      <div className="section-container">
        <div className="contact-wrapper">
          <div className="contact-info">
            <p className="section-kicker">06 / GET IN TOUCH</p>
            <h2 className="section-title">
              Have an idea? <br />
              <span>Let's make it real.</span>
            </h2>
            <p className="contact-lead">
              Always open to discussing new engineering opportunities, creative
              collaborations, or high-impact full-stack development projects.
            </p>

            <div className="contact-actions-box">
              <button type="button" className="email-copy-pill interactive" onClick={handleCopyEmail} aria-label="Copy email address">
                <span className="email-label">{emailAddress}</span>
                <span className="copy-badge">
                  {copied ? '✓ Copied!' : 'Copy Email'}
                </span>
              </button>

              <a
                href={`mailto:${emailAddress}`}
                className="btn-pill-solid interactive"
                style={{ width: 'fit-content', marginTop: '16px' }}
              >
                <span>Direct Email</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </a>
            </div>

            <div className="social-links-row">
              <a
                href="https://www.linkedin.com/in/sanjana-banjare/"
                target="_blank"
                rel="noreferrer"
                className="social-pill interactive"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://github.com/Sanjanabanjare"
                target="_blank"
                rel="noreferrer"
                className="social-pill interactive"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          <div className="contact-form-container">
            <form className="contact-glass-form" onSubmit={handleSubmit}>
              <h3 className="form-heading">Send a Quick Message</h3>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  minLength={2}
                  maxLength={80}
                  required
                  placeholder="e.g. Sanjana Banjare"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="interactive"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  placeholder="e.g. alex@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="interactive"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  minLength={10}
                  maxLength={4000}
                  required
                  rows={4}
                  placeholder="Tell me about your project, idea, or role..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="interactive"
                />
              </div>

              <p className="contact-form-status" role="status" aria-live="polite">{formStatus}</p>
              <button type="submit" className="btn-form-submit interactive">
                <span>{formSent ? 'Message sent ✓' : 'Send Message ↗'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
