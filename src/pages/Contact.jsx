import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please fill out all required fields before submitting.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
    setSubmitted(false);
  };

  return (
    <div className="page-container">
      <div className="card contact-card">
        <h1>Contact Us</h1>
        <p className="subtitle">
          Have a question, city request, or bug report? Drop a message below.
        </p>

        {submitted ? (
          <div className="success-banner">
            <h3>Message Sent Successfully</h3>
            <p>
              Thank you, <strong>{formData.name}</strong>. We have received your message regarding{' '}
              <em>{formData.subject}</em> and will respond to <strong>{formData.email}</strong>{' '}
              shortly.
            </p>
            <button onClick={handleReset} className="primary-btn" style={{ marginTop: '1rem' }}>
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="contact-form" noValidate>
            {error && <p className="error-msg">{error}</p>}

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
              >
                <option value="General Inquiry">General Inquiry</option>
                <option value="Request a New City">Request a New City</option>
                <option value="Report a Data Issue">Report a Data Issue</option>
                <option value="Feedback & Suggestions">Feedback & Suggestions</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="primary-btn">
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}