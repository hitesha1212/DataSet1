import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore, serverTimestamp } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAUMs-8g7cZt4Jq58vB3Ge3vqhzNoggJwY",
  authDomain: "projpulseai.firebaseapp.com",
  projectId: "projpulseai",
  storageBucket: "projpulseai.firebasestorage.app",
  messagingSenderId: "1080085005754",
  appId: "1:1080085005754:web:43e0e782249dacde360983",
  measurementId: "G-WJXYM863HC"
};

// 🔥 Initialize Firebase
const app = initializeApp(firebaseConfig);

// 🔐 Auth
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();

// 🗄️ Firestore DB
export const db = getFirestore(app);

// ⏱️ Timestamp helper (VERY USEFUL)
export { serverTimestamp };