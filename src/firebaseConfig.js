import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth, signInAnonymously } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCgcMQrtk6Cj54Ve5lIxFEP_YBK17stLt0",
  authDomain: "react-firebase-curd-7ca5d.firebaseapp.com",
  projectId: "react-firebase-curd-7ca5d",
  storageBucket: "react-firebase-curd-7ca5d.firebasestorage.app",
  messagingSenderId: "343833955428",
  appId: "1:343833955428:web:71b0bcaa7221f9a6a12371",
  measurementId: "G-6HTX37WX46",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);

signInAnonymously(auth).catch((err) =>
  console.error("anonymous sign-in failed", err)
);
