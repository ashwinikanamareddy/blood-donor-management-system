// src/firebase.js

import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyA7DNMqVRtB0VjkdRYyUOexxrb0DwSGeyw",
    authDomain: "blooddonor-15b64.firebaseapp.com",
    projectId: "blooddonor-15b64",
    storageBucket: "blooddonor-15b64.firebasestorage.app",
    messagingSenderId: "830168185492",
    appId: "1:830168185492:web:e083094d86e2b1274b1281"
};

// ✅ Prevent duplicate app initialization (VERY IMPORTANT in Vite/React)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Firebase services
const auth = getAuth(app);
const db = getFirestore(app);
const rtdb = getDatabase(app);

export { app, auth, db, rtdb };
export default app;
