import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { missingFirebaseEnv } from "./utils/firebaseEnvironment";

const env = import.meta.env;
const missing = missingFirebaseEnv(env);
if (missing.length) {
  throw new Error(`Missing Firebase configuration: ${missing.join(", ")}`);
}

const app = initializeApp({
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID,
});

export const storage = getStorage(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
