import { useState } from 'react';
import { getWhatsAppUrl, getWhatsAppUrlWithMessage } from '../config/whatsapp';
import { sendContactNotification } from '../config/email';
import { saveContactSubmission } from '../firebase/submissions';
import './Contact.css';

const Contact = () => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async e => {
    e.preventDefault();

    try {
      // Save to Firebase Firestore (primary storage)
      await saveContactSubmission(contactForm);
      
      // Send notification email (optional - won't fail if email fails)
      await sendContactNotification(contactForm);
      
      setSubmitted(true);
      setContactForm({ name: '', email: '', message: '' });

      setTimeout(() => {
        setSubmitted(false);
      }, 3000);
    } catch (error) {
      console.error('Failed to submit contact form:', error);
      alert('Failed to send your message. Please try again later.');
    }
  };

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <h2 className="section-title">Contact Us</h2>
        <p className="section-subtitle">
          Have a question or ready to place an order? We are here to help!
        </p>

        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">📧</div>
              <div>
                <h3>Email Us</h3>
                <a href="mailto:aryanbhardwaj2141@gmail.com">aryanbhardwaj2141@gmail.com</a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div>
                <h3>Call Us</h3>
                <a href="tel:+919828282410">+91-9828282410</a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div>
                <h3>Visit Us</h3>
                <p>
                  RB Ventures
                  <br />
                  Jaipur, Rajasthan
                  <br />
                  India
                </p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">💬</div>
              <div>
                <h3>WhatsApp</h3>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-link"
                >
                  Chat with us on WhatsApp
                </a>
                <a
                  href={getWhatsAppUrlWithMessage('I need help with an order')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-link whatsapp-link-secondary"
                >
                  Order Support
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            {submitted ? (
              <div className="contact-success">
                <div className="success-icon-small">✓</div>
                <h3>Message Sent!</h3>
                <p>We will get back to you within 24 hours.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="contact-name">Name *</label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    value={contactForm.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">Email *</label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    value={contactForm.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message">Message *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={contactForm.message}
                    onChange={handleChange}
                    rows="6"
                    required
                    placeholder="Tell us how we can help..."
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary contact-submit">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.963123456789!2d75.7872709!3d26.9124336!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db3b5c8a5b5b5%3A0x1c0b5c5c5c5c5c5c!2sJaipur%2C%20Rajasthan%2C%20India!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{ border: 0, borderRadius: '12px' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Office Location - Jaipur, Rajasthan, India"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;
