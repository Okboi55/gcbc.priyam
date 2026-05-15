// Firebase SDK imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA37mghhASwCWKt5ndDScTJZIvgb2Ur7fo",
  authDomain: "nahataconnecta.firebaseapp.com",
  projectId: "nahataconnecta",
  storageBucket: "nahataconnecta.firebasestorage.app",
  messagingSenderId: "973920400976",
  appId: "1:973920400976:web:aa0c53ed0e858f0fea8355"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);