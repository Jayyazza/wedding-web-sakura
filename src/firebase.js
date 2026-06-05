import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAcj7Wc-YsIFKWBs3Ght8q_yBIIIQ4NznY",
  authDomain: "wedding-web-cbbbb.firebaseapp.com",
  projectId: "wedding-web-cbbbb",
  storageBucket: "wedding-web-cbbbb.firebasestorage.app",
  messagingSenderId: "903331701355",
  appId: "1:903331701355:web:40af70b96a5c9e35f4072e",
  measurementId: "G-0BL0N9TZ3G"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);