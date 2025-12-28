// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

// TODO: Replace the following with your app's Firebase project configuration
// For the purpose of the build, these are placeholder values
const firebaseConfig = {
  apiKey: "AIzaSyD-PLACEHOLDER-KEY",
  authDomain: "santa-avatar-system.firebaseapp.com",
  projectId: "santa-avatar-system",
  storageBucket: "santa-avatar-system.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};

// Initialize Firebase
// We wrap this in a try-catch because in a sandbox environment without internet
// or valid keys, this might fail or warn.
let app, db, storage, auth;

try {
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    storage = getStorage(app);
    auth = getAuth(app);
    console.log("Firebase initialized (mock config)");
} catch (e) {
    console.warn("Firebase initialization failed (expected in sandbox/mock env):", e);
}

export { app, db, storage, auth };
