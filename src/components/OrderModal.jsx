import { useState, useEffect } from 'react';
import { sendOrderNotification } from '../config/email';
import { saveOrderSubmission } from '../firebase/submissions';
import './OrderModal.css';

const OrderModal = ({ product, user, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    product: '',
    quantity: 1,
    requirements: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.displayName || user.email?.split('@')[0] || '',
        email: user.email || '',
        product: product?.name || ''
      }));
    }
  }, [user, product]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Save to Firebase Firestore (primary storage)
      await saveOrderSubmission(formData);
      
      // Send notification email (optional - won't fail if email fails)
      await sendOrderNotification(formData);
      
      setLoading(false);
      setSubmitted(true);
      
      // Reset form after 3 seconds and close modal
      setTimeout(() => {
        onClose();
        setSubmitted(false);
      }, 3000);
    } catch (error) {
      console.error('Failed to submit order:', error);
      setLoading(false);
      alert('Failed to submit your order. Please try again later or contact us directly.');
    }
  };

  // Safety check
  if (!user || !product) {
    return null;
  }

  if (submitted) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content success-modal" onClick={(e) => e.stopPropagation()}>
          <div className="success-content">
            <div className="success-icon">✓</div>
            <h2>Order Submitted Successfully!</h2>
            <p>We'll contact you shortly with pricing and further details.</p>
            <p className="success-note">Thank you for your interest!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content order-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        <div className="order-form-container">
          <h2 className="order-title">Place Your Order</h2>
          <p className="order-subtitle">Fill in the details below and we'll get back to you with pricing</p>

          {product && (
            <div className="selected-product">
              <img src={product.image} alt={product.name} className="selected-product-image" />
              <div>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="order-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div className="form-group">
                <label htmlFor="quantity">Quantity *</label>
                <input
                  type="number"
                  id="quantity"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  min="1"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="product">Selected Product *</label>
              <input
                type="text"
                id="product"
                name="product"
                value={formData.product}
                onChange={handleChange}
                required
                readOnly
              />
            </div>

            <div className="form-group">
              <label htmlFor="requirements">Additional Requirements</label>
              <textarea
                id="requirements"
                name="requirements"
                value={formData.requirements}
                onChange={handleChange}
                rows="4"
                placeholder="Any specific customization, branding requirements, or special instructions..."
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary order-submit" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Order'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default OrderModal;
