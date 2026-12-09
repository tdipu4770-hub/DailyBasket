import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAtJGKl2TTSi8IdjWgeWwYWQu3OxXF1CAM",
  authDomain: "dailybasket-c0dd3.firebaseapp.com",
  projectId: "dailybasket-c0dd3",
  storageBucket: "dailybasket-c0dd3.firebasestorage.app",
  messagingSenderId: "355599369391",
  appId: "1:355599369391:web:c1a4e1a6a88212b2ef405a"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const ADMIN_UID = "alx1VLQ6eFc2CNxF74ujZZEeioD2";
