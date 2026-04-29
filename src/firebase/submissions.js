import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './config';

/**
 * Save a contact form submission to Firestore
 */
export const saveContactSubmission = async (formData) => {
  try {
    const docRef = await addDoc(collection(db, 'contactSubmissions'), {
      name: formData.name,
      email: formData.email,
      message: formData.message,
      type: 'contact',
      timestamp: serverTimestamp(),
      status: 'new',
    });
    return docRef.id;
  } catch (error) {
    console.error('Error saving contact submission:', error);
    throw error;
  }
};

/**
 * Save a query/FAQ form submission to Firestore
 */
export const saveQuerySubmission = async (formData) => {
  try {
    const docRef = await addDoc(collection(db, 'querySubmissions'), {
      name: formData.name,
      email: formData.email,
      query: formData.query,
      type: 'query',
      timestamp: serverTimestamp(),
      status: 'new',
    });
    return docRef.id;
  } catch (error) {
    console.error('Error saving query submission:', error);
    throw error;
  }
};

/**
 * Save an order request submission to Firestore
 */
export const saveOrderSubmission = async (formData) => {
  try {
    const docRef = await addDoc(collection(db, 'orderSubmissions'), {
      name: formData.name,
      email: formData.email,
      phone: formData.phone || 'Not provided',
      product: formData.product,
      quantity: formData.quantity || 1,
      requirements: formData.requirements || 'No additional requirements',
      type: 'order',
      timestamp: serverTimestamp(),
      status: 'new',
    });
    return docRef.id;
  } catch (error) {
    console.error('Error saving order submission:', error);
    throw error;
  }
};

