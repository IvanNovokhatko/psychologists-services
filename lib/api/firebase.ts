import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBXN0ReMXXCwHx1yZ4qh0JVhN6FUHs1QEY",
  authDomain: "psychologists-services-f7df9.firebaseapp.com",
  projectId: "psychologists-services-f7df9",
  storageBucket: "psychologists-services-f7df9.firebasestorage.app",
  messagingSenderId: "647125692810",
  appId: "1:647125692810:web:7c1d6721291694719e5873",
  measurementId: "G-XKXH2T0WND",
  databaseURL: "https://psychologists-services-f7df9-default-rtdb.europe-west1.firebasedatabase.app",
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth();