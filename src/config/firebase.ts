import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Firebase configuration
// Project: StoriesForKidsApp
// Project ID: storiesforkidsapp-6b6a7
// Project Number: 383403099366
// Support Email: david@togetheronmission.org
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || "AIzaSyBVx-7U97ol53au-PW4CTpeoqeCVYNE6_c",
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || "storiesforkidsapp-6b6a7.firebaseapp.com",
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || "storiesforkidsapp-6b6a7",
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || "storiesforkidsapp-6b6a7.firebasestorage.app",
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "383403099366",
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || "1:383403099366:web:3805e7894fd7e81056e727",
};

// Initialize Firebase
console.log('🔥 [Firebase] Initializing Firebase...');
console.log('🔥 [Firebase] Config:', {
  projectId: firebaseConfig.projectId,
  authDomain: firebaseConfig.authDomain,
  apiKey: firebaseConfig.apiKey ? `${firebaseConfig.apiKey.substring(0, 10)}...` : 'missing',
});

const app = initializeApp(firebaseConfig);
console.log('✅ [Firebase] Firebase app initialized');

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

console.log('✅ [Firebase] Firestore database initialized');
console.log('✅ [Firebase] Database app name:', db.app.name);
console.log('✅ [Firebase] Database project ID:', db.app.options.projectId);
console.log('✅ [Firebase] Database should be: storiesforkidsapp-6b6a7 (default)');
console.log('✅ [Firebase] Auth initialized:', auth.app.name);

export default app;

