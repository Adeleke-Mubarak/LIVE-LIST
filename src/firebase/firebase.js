import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyBrTqhCN1KLfKscLvay221ppK6jXuKjesg',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'live-list-7b3e3.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'live-list-7b3e3',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'live-list-7b3e3.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '428520141444',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:428520141444:web:de95ef9e5ce981c0a188d1',
  measurementId: 'G-8BWRCLY9QE'
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
