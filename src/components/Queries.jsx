import { useState } from 'react';
import './Queries.css';
import { sendQueryNotification } from '../config/email';
import { saveQuerySubmission } from '../firebase/submissions';

const faqData = [
  {
    id: 1,
    question: 'What is the minimum order quantity?',
    answer: 'Our minimum order quantity varies by product. For most items, we accept orders starting from 10 units. For bulk orders (100+ units), we offer special pricing and customization options. Contact us for specific requirements.'
  },
  {
    id: 2,
    question: 'Is custom branding available?',
    answer: 'Yes! We specialize in custom branding. We can add your company logo, colors, and messaging to most of our products. Our design team will work with you to ensure your brand is represented perfectly. Custom branding typically adds 2-3 business days to production time.'
  },
  {
    id: 3,
    question: 'What is the delivery timeline?',
    answer: 'Standard orders are processed within 3-5 business days and shipped within 7-10 business days. For custom branded items, add an additional 3-5 business days. Rush orders are available for an additional fee. International shipping may take 2-4 weeks depending on the destination.'
  },
  {
    id: 4,
    question: 'Do you offer bulk order discounts?',
    answer: 'Absolutely! We offer tiered pricing for bulk orders. Discounts start at 10% for orders of 50+ units, 15% for 100+ units, and up to 25% for orders exceeding 500 units. Contact our sales team for a customized quote based on your specific requirements.'
  },
  {
    id: 5,
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, bank transfers, and purchase orders for corporate clients. Payment terms can be arranged for established business relationships. A 50% deposit is typically required to begin production on custom orders.'
  },
  {
    id: 6,
    question: 'Can I see samples before placing a bulk order?',
    answer: 'Yes! We offer sample orders for most products. Sample fees vary by product and are typically credited toward your first bulk order. Samples are usually shipped within 2-3 business days. Contact us to request samples.'
  }
];

const Queries = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [queryForm, setQueryForm] = useState({
    name: '',
    email: '',
    query: ''
  });
  const [querySubmitted, setQuerySubmitted] = useState(false);

  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  const handleQueryChange = (e) => {
    setQueryForm({
      ...queryForm,
      [e.target.name]: e.target.value
    });
  };

  const handleQuerySubmit = async (e) => {
    e.preventDefault();

    try {
      // Save to Firebase Firestore (primary storage)
      await saveQuerySubmission(queryForm);
      
      // Send notification email (optional - won't fail if email fails)
      await sendQueryNotification(queryForm);
      
      setQuerySubmitted(true);
      setQueryForm({ name: '', email: '', query: '' });

      setTimeout(() => {
        setQuerySubmitted(false);
      }, 3000);
    } catch (error) {
      console.error('Failed to submit query:', error);
      alert('Failed to send your query. Please try again later.');
    }
  };

  return (
    <section id="queries" className="queries section">
      <div className="container">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <p className="section-subtitle">
          Find answers to common questions about our corporate gifting services
        </p>

        <div className="faq-container">
          {faqData.map((faq) => (
            <div
              key={faq.id}
              className={`faq-item ${openFaq === faq.id ? 'open' : ''}`}
            >
              <button
                className="faq-question"
                onClick={() => toggleFaq(faq.id)}
                aria-expanded={openFaq === faq.id}
              >
                <span>{faq.question}</span>
                <span className="faq-icon">{openFaq === faq.id ? '−' : '+'}</span>
              </button>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="query-section">
          <h3 className="query-section-title">Still Have Questions?</h3>
          <p className="query-section-subtitle">Ask us anything and we'll get back to you soon</p>

          {querySubmitted ? (
            <div className="query-success">
              <div className="success-icon-small">✓</div>
              <p>Your query has been submitted! We'll respond within 24 hours.</p>
            </div>
          ) : (
            <form className="query-form" onSubmit={handleQuerySubmit}>
              <div className="query-form-row">
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    value={queryForm.name}
                    onChange={handleQueryChange}
                    placeholder="Your Name"
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    value={queryForm.email}
                    onChange={handleQueryChange}
                    placeholder="Your Email"
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <textarea
                  name="query"
                  value={queryForm.query}
                  onChange={handleQueryChange}
                  placeholder="Your Query..."
                  rows="4"
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary query-submit">
                Submit Query
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Queries;
