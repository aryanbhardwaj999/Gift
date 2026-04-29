import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// TODO: Replace with your Firebase config
// Get this from Firebase Console > Project Settings > General > Your apps
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyB6dDBYF3vm46q1yxdeg3RytegJD0ycmR8',
  authDomain: 'fonbee-7bf7c.firebaseapp.com',
  projectId: 'fonbee-7bf7c',
  storageBucket: 'fonbee-7bf7c.firebasestorage.app',
  messagingSenderId: '844434292868',
  appId: '1:844434292868:web:a7e9b7fa83fdebbd39c2d1',
  measurementId: 'G-2NPWC60Z4Y',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Initialize Firestore
export const db = getFirestore(app);

export default app;
