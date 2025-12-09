import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDCZhPQIaZnA3FYdc9EVgjNIYM3tAFKpas",
  authDomain: "aomr-1be32.firebaseapp.com",
  projectId: "aomr-1be32",
  storageBucket: "aomr-1be32.firebasestorage.app",
  messagingSenderId: "867158747878",
  appId: "1:867158747878:web:2f488e76fd2ac56922a927",
  measurementId: "G-2BXPDK4DBQ",
};

// Inicializa apenas uma vez
export const app = !getApps().length
  ? initializeApp(firebaseConfig)
  : getApps()[0];

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
