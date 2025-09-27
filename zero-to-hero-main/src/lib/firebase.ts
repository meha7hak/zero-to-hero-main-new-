import { initializeApp, getApps, getApp } from 'firebase/app'
import { getAnalytics } from 'firebase/analytics'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyBjuNmOu3IPhwagMXL--zafBm8SP4PiWIY",
  authDomain: "waste-b7564.firebaseapp.com",
  projectId: "waste-b7564",
  storageBucket: "waste-b7564.firebasestorage.app",
  messagingSenderId: "207648679705",
  appId: "1:207648679705:web:f539ac3d57def868ac8788",
  measurementId: "G-81H56EGC5S"
}

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()

// Initialize Analytics only in the browser
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : undefined


