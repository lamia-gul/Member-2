import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database'; // 👈 Added Realtime Database

// ⚠️ IMPORTANT: Replace the values inside this object with your ACTUAL 
// Firebase keys from your Firebase Console settings!
const firebaseConfig = {
  apiKey: "AIzaSyANu4XjD5FL6vtAvuYQKu-flHM-wtEyxqM",
  authDomain: "habit-5d386.firebaseapp.com",
  databaseURL: "https://habit-5d386-default-rtdb.firebaseio.com",
  projectId: "habit-5d386",
  storageBucket: "habit-5d386.firebasestorage.app",
  messagingSenderId: "808547367592",
  appId: "1:808547367592:web:f3ce662547bf898099a09d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Authentication so your Profile tab can use it
export const auth = getAuth(app);

// Export Realtime Database so your Redux store can save habits to it
export const database = getDatabase(app);