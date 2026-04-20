import React, { useState } from 'react';
import './ContactPage.css';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="contact-page">
      {/* Hero */}
      <section className="contact-hero">
        <div className="container">
          <p className="section-label">Get in Touch</p>
          <h1>Contact <span>Us</span></h1>
          <p className="contact-hero__sub">
            We would love to hear from you. Please kindly leave your contacts and questions here.
            We will get back to you within a few hours.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="contact-main section">
        <div className="container contact-main__grid">
          {/* Info */}
          <div className="contact-info">
            <h2>Reach Out to Us!</h2>
            <p className="contact-info__desc">
              Didn't find the course that you have in mind? Please share it with us. Looking for
              something different? We are here to help.
            </p>

            <div className="contact-info__items">
              <div className="contact-info__item">
                <div className="contact-info__icon">📍</div>
                <div>
                  <h4>Office Address</h4>
                  <p>
                    5th Floor, ICAN-BOI, ICAN Office,<br />
                    82, Muritala Muhammed Way,<br />
                    Ebute-Metta, Lagos, Nigeria.
                  </p>
                </div>
              </div>

              <div className="contact-info__item">
                <div className="contact-info__icon">🕒</div>
                <div>
                  <h4>Office Hours</h4>
                  <p>
                    Monday to Thursday<br />
                    9:00am – 4:00pm
                  </p>
                </div>
              </div>

              <div className="contact-info__item">
                <div className="contact-info__icon">📞</div>
                <div>
                  <h4>Phone / WhatsApp</h4>
                  <p>
                    <a href="tel:+2347044576011">+234 704 457 6011</a><br />
                    <a href="tel:+2348110866896">+234 811 086 6896</a>
                  </p>
                </div>
              </div>

              <div className="contact-info__item">
                <div className="contact-info__icon">✉️</div>
                <div>
                  <h4>Email</h4>
                  <p>
                    <a href="mailto:admin@icanonlinetutors.com">
                      admin@icanonlinetutors.com
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="contact-info__social">
              <h4>Follow Us</h4>
              <div className="contact-info__social-links">
                <a href="https://www.facebook.com/icanonlinetutors" target="_blank" rel="noreferrer" aria-label="Facebook">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                  </svg>
                </a>
                <a href="https://www.instagram.com/icanonlinetutors" target="_blank" rel="noreferrer" aria-label="Instagram">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <circle cx="12" cy="12" r="4"/>
                    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
                  </svg>
                </a>
                <a href="https://www.youtube.com/icanonlinetutors" target="_blank" rel="noreferrer" aria-label="YouTube">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
                    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#fff"/>
                  </svg>
                </a>
                <a href="https://www.linkedin.com/company/icanonlinetutors" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                    <rect x="2" y="9" width="4" height="12"/>
                    <circle cx="4" cy="4" r="2"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrap">
            {submitted ? (
              <div className="contact-success">
                <div className="contact-success__icon">✅</div>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. We'll get back to you shortly.</p>
                <button
                  className="btn btn-primary"
                  onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', phone: '', subject: '', message: '' }); }}
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <h2>Send Us a Message</h2>
                <div className="contact-form__row">
                  <div className="contact-form__field">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="contact-form__field">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="contact-form__row">
                  <div className="contact-form__field">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+234 000 000 0000"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="contact-form__field">
                    <label htmlFor="subject">Subject *</label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="e.g. Course Enquiry"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="contact-form__field">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary contact-form__submit">
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* WhatsApp Banner */}
      <section className="contact-wa">
        <div className="container contact-wa__inner">
          <div className="contact-wa__icon">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="#fff">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
            </svg>
          </div>
          <div>
            <h3>Chat with us on WhatsApp</h3>
            <p>Get instant responses from our team. We're available Mon–Thu, 9am–4pm.</p>
          </div>
          <a
            href="https://wa.me/2347044576011"
            className="btn btn-primary"
            target="_blank"
            rel="noreferrer"
          >
            Chat Now
          </a>
        </div>
      </section>
    </main>
  );
}
