import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { firebaseConfig, isFirebaseConfigured } from './config';

/**
 * Initializes Firebase services safely.
 * Returns null instances if Firebase credentials are unconfigured in development/test,
 * preventing unhandled client-side exceptions while allowing fallback mock behaviors.
 */
export function initializeFirebase(): {
  app: FirebaseApp | null;
  auth: Auth | null;
  firestore: Firestore | null;
} {
  try {
    const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
    const auth = getAuth(app);
    const firestore = getFirestore(app);
    return { app, auth, firestore };
  } catch (err) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn(
        '[Ultimatum Firebase] Using simulated offline mode. Configure NEXT_PUBLIC_FIREBASE_* variables in .env for production Firebase services.',
        err
      );
    }
    return { app: null, auth: null, firestore: null };
  }
}
