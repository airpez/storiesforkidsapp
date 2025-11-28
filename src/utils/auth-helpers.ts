import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  User,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../config/firebase';

// For web, Firebase handles Google sign-in natively with signInWithPopup
// For native apps, we'll need additional setup later

/**
 * Sign up with email and password
 */
export async function signUpWithEmail(email: string, password: string, displayName?: string): Promise<User> {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Update display name if provided
    if (displayName && user) {
      await updateProfile(user, { displayName });
    }

    return user;
  } catch (error: any) {
    console.error('Error signing up:', error);
    throw new Error(error.message || 'Failed to sign up');
  }
}

/**
 * Sign in with email and password
 */
export async function signInWithEmail(email: string, password: string): Promise<User> {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error: any) {
    console.error('Error signing in:', error);
    throw new Error(error.message || 'Failed to sign in');
  }
}

/**
 * Sign in with Google
 * 
 * For web: Uses Firebase's signInWithPopup (works automatically)
 * For native: Will require additional setup (not yet implemented)
 */
export async function signInWithGoogle(): Promise<User> {
  try {
    const provider = new GoogleAuthProvider();
    
    // For web, use Firebase's signInWithPopup
    if (typeof window !== 'undefined') {
      const result = await signInWithPopup(auth, provider);
      return result.user;
    }

    // For native apps, Google Sign-In requires additional setup
    // For now, show a helpful error message
    throw new Error(
      'Google Sign-In on native apps requires additional configuration. ' +
      'Please use email/password authentication for now.'
    );
  } catch (error: any) {
    console.error('Error signing in with Google:', error);
    
    // If it's our custom error, throw it as-is
    if (error.message && error.message.includes('native apps')) {
      throw error;
    }
    
    // Otherwise, provide a user-friendly error message
    throw new Error(error.message || 'Failed to sign in with Google. Please try again.');
  }
}

/**
 * Get user-friendly error messages
 */
export function getAuthErrorMessage(error: string): string {
  const errorMessages: { [key: string]: string } = {
    'auth/email-already-in-use': 'This email is already registered. Please sign in instead.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/operation-not-allowed': 'This sign-in method is not enabled.',
    'auth/weak-password': 'Password should be at least 6 characters.',
    'auth/user-disabled': 'This account has been disabled.',
    'auth/user-not-found': 'No account found with this email.',
    'auth/wrong-password': 'Incorrect password. Please try again.',
    'auth/network-request-failed': 'Network error. Please check your connection.',
    'auth/too-many-requests': 'Too many failed attempts. Please try again later.',
  };

  return errorMessages[error] || 'An error occurred. Please try again.';
}

