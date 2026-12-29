import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

// Customer ke liye alag Firebase App: Admin ke login ko touch nahi karta.
const firebaseConfig = {
  apiKey: "AIzaSyAtJGKl2TTSi8IdjWgeWwYWQu3OxXF1CAM",
  authDomain: "dailybasket-c0dd3.firebaseapp.com",
  projectId: "dailybasket-c0dd3",
  storageBucket: "dailybasket-c0dd3.firebasestorage.app",
  messagingSenderId: "355599369391",
  appId: "1:355599369391:web:c1a4e1a6a88212b2ef405a"
};

const customerApp = initializeApp(firebaseConfig, "DailyBasketCustomer");

// Keep a local Firestore cache so products can appear sooner on repeat visits.
// Multiple tabs are supported; Admin's separate Firebase app is not changed.
export const customerAuth = getAuth(customerApp);
export const customerDb = initializeFirestore(customerApp, {
  localCache: persistentLocalCache({
    tabManager: persistentMultipleTabManager()
  })
});
