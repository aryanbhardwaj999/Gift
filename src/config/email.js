import emailjs from '@emailjs/browser';

// Using a SINGLE EmailJS template for all notifications
// All submissions are stored in Firebase Firestore - check Firebase Console to view them
// This email is just a notification that a new submission was received

export const EMAILJS_SERVICE_ID = 'service_ntk17zo';
export const EMAILJS_NOTIFICATION_TEMPLATE_ID = 'template_oqs69zb'; // Single template for all notifications
export const EMAILJS_PUBLIC_KEY = 'AetwPMdBuVWDnyZtG';

/**
 * Send notification email for contact form submission
 * All data is stored in Firebase Firestore - check Firebase Console to view
 */
export const sendContactNotification = async form => {
  try {
    const templateParams = {
      from_name: form.name,
      from_email: form.email,
      message: `New Contact Form Submission\n\nName: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}\n\nView all submissions in Firebase Console: https://console.firebase.google.com/project/fonbee-7bf7c/firestore`,
      subject: 'New Contact Form Submission - Fonbee',
      source: 'Contact Form',
    };

    return emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_NOTIFICATION_TEMPLATE_ID,
      templateParams,
      EMAILJS_PUBLIC_KEY
    );
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Failed to send notification email:', error);
    // Don't throw - submission is already saved to Firestore
  }
};

/**
 * Send notification email for query form submission
 * All data is stored in Firebase Firestore - check Firebase Console to view
 */
export const sendQueryNotification = async form => {
  try {
    const templateParams = {
      from_name: form.name,
      from_email: form.email,
      message: `New Query/FAQ Submission\n\nName: ${form.name}\nEmail: ${form.email}\n\nQuery:\n${form.query}\n\nView all submissions in Firebase Console: https://console.firebase.google.com/project/fonbee-7bf7c/firestore`,
      subject: 'New Query Submission - Fonbee',
      source: 'Query Form',
    };

    return emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_NOTIFICATION_TEMPLATE_ID,
      templateParams,
      EMAILJS_PUBLIC_KEY
    );
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Failed to send notification email:', error);
    // Don't throw - submission is already saved to Firestore
  }
};

/**
 * Send notification email for order request submission
 * All data is stored in Firebase Firestore - check Firebase Console to view
 */
export const sendOrderNotification = async formData => {
  try {
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: `New Order Request\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${
        formData.phone || 'Not provided'
      }\nProduct: ${formData.product}\nQuantity: ${
        formData.quantity || 1
      }\n\nAdditional Requirements:\n${
        formData.requirements || 'None'
      }\n\nView all submissions in Firebase Console: https://console.firebase.google.com/project/fonbee-7bf7c/firestore`,
      subject: 'New Order Request - Fonbee',
      source: 'Order Form',
    };

    return emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_NOTIFICATION_TEMPLATE_ID,
      templateParams,
      EMAILJS_PUBLIC_KEY
    );
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Failed to send notification email:', error);
    // Don't throw - submission is already saved to Firestore
  }
};
