import React, { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = e =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = () => {
    // 🔌 Wire this to Formspree, EmailJS, or your own backend.
    // Example with Formspree: https://formspree.io/
    alert('Message sent! (connect this to Formspree or EmailJS 💌)');
    setSent(true);
  };

  return (
    <div className="page" style={{ paddingTop: '70px' }}>
      <div className="page-content">
        <p className="section-tag fade-up">Let's connect</p>
        <h2 className="page-title fade-up">
          Get in <em>touch</em>
        </h2>

        <div className="contact__wrap">
          {/* Left — info & social links */}
          <div className="contact__info fade-up">
            <p>
              I'm always open to new opportunities, collaborations, or just a
              friendly chat about tech and ideas. Drop me a message — I'd love
              to hear from you.
            </p>

            <div className="contact__links">
              <a href="mailto:rajab@email.com" className="contact-link">
                <div className="contact-link__icon contact-link__icon--matcha">✉️</div>
                <div>
                  <div className="contact-link__label">Email</div>
                  <div className="contact-link__value">rajab@email.com</div>
                </div>
              </a>

              <a
                href="https://github.com/YOUR_USERNAME"
                target="_blank"
                rel="noreferrer"
                className="contact-link"
              >
                <div className="contact-link__icon contact-link__icon--pink">🐙</div>
                <div>
                  <div className="contact-link__label">GitHub</div>
                  <div className="contact-link__value">github.com/rajab</div>
                </div>
              </a>

              <a
                href="https://linkedin.com/in/YOUR_USERNAME"
                target="_blank"
                rel="noreferrer"
                className="contact-link"
              >
                <div className="contact-link__icon contact-link__icon--matcha">💼</div>
                <div>
                  <div className="contact-link__label">LinkedIn</div>
                  <div className="contact-link__value">linkedin.com/in/rajab</div>
                </div>
              </a>
            </div>
          </div>

          {/* Right — form */}
          <div className="contact__form fade-up">
            {sent ? (
              <div className="contact__thanks">
                <span>🌿</span>
                <p>Thanks for reaching out! I'll get back to you soon.</p>
              </div>
            ) : (
              <>
                <div className="form-field">
                  <label className="form-label">Name</label>
                  <input
                    className="form-input"
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label">Email</label>
                  <input
                    className="form-input"
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label">Message</label>
                  <textarea
                    className="form-input form-input--textarea"
                    name="message"
                    placeholder="Say hello..."
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                <button className="btn-primary" onClick={handleSubmit}>
                  Send message →
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
