// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDJM7D0D2DO30T2j5kYeirbni5vXazSY78",
  authDomain: "todo-app-expo-learn-2026-b.firebaseapp.com",
  projectId: "todo-app-expo-learn-2026-b",
  storageBucket: "todo-app-expo-learn-2026-b.firebasestorage.app",
  messagingSenderId: "210499646036",
  appId: "1:210499646036:web:1f88e89ac08373c615f3c1",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
