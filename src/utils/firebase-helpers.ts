import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp 
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../config/firebase';
import { Story } from '../types';

// Stories collection reference
const storiesCollection = collection(db, 'stories');

// Log database info
console.log('🔥 [firebase-helpers] Database initialized:', db.app.name);
console.log('🔥 [firebase-helpers] Database project:', db.app.options.projectId);
console.log('🔥 [firebase-helpers] Stories collection path:', storiesCollection.path);

/**
 * Get all stories
 */
export async function getAllStories(): Promise<Story[]> {
  try {
    const q = query(storiesCollection, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate() || new Date(),
      updatedAt: doc.data().updatedAt?.toDate() || new Date(),
    })) as Story[];
  } catch (error) {
    console.error('Error fetching stories:', error);
    throw error;
  }
}

/**
 * Get a single story by ID
 */
export async function getStoryById(storyId: string): Promise<Story | null> {
  try {
    const storyDoc = await getDoc(doc(db, 'stories', storyId));
    
    if (!storyDoc.exists()) {
      return null;
    }
    
    return {
      id: storyDoc.id,
      ...storyDoc.data(),
      createdAt: storyDoc.data().createdAt?.toDate() || new Date(),
      updatedAt: storyDoc.data().updatedAt?.toDate() || new Date(),
    } as Story;
  } catch (error) {
    console.error('Error fetching story:', error);
    throw error;
  }
}

/**
 * Create a new story
 */
export async function createStory(storyData: Omit<Story, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
  console.log('📝 [createStory] Starting story creation...');
  console.log('📝 [createStory] Story data:', JSON.stringify(storyData, null, 2));
  console.log('📝 [createStory] Stories collection:', storiesCollection.path);
  
  try {
    const storyPayload = {
      ...storyData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };
    
    console.log('📝 [createStory] Story payload with timestamps:', JSON.stringify({
      ...storyPayload,
      createdAt: 'Timestamp.now()',
      updatedAt: 'Timestamp.now()',
    }, null, 2));
    
    console.log('📝 [createStory] Attempting to add document to Firestore...');
    console.log('📝 [createStory] Database:', db.app.options.projectId);
    console.log('📝 [createStory] Collection path:', storiesCollection.path);
    
    const docRef = await addDoc(storiesCollection, storyPayload);
    
    console.log('✅ [createStory] Story created successfully!');
    console.log('✅ [createStory] Document ID:', docRef.id);
    console.log('✅ [createStory] Document path:', docRef.path);
    console.log('✅ [createStory] Full document reference:', docRef);
    
    // Try to read it back immediately to verify
    try {
      const verifyDoc = await getDoc(docRef);
      console.log('✅ [createStory] Verification read successful:', verifyDoc.exists());
      if (verifyDoc.exists()) {
        console.log('✅ [createStory] Document data:', verifyDoc.data());
      } else {
        console.error('❌ [createStory] Document does not exist after creation!');
      }
    } catch (verifyError: any) {
      console.error('⚠️ [createStory] Could not verify document:', verifyError);
      console.error('⚠️ [createStory] Error code:', verifyError.code);
      console.error('⚠️ [createStory] Error message:', verifyError.message);
    }
    
    // Also try to query all stories to see if it appears
    try {
      console.log('🔍 [createStory] Querying all stories to verify...');
      const allStories = await getAllStories();
      console.log('🔍 [createStory] Total stories in database:', allStories.length);
      const foundStory = allStories.find(s => s.id === docRef.id);
      if (foundStory) {
        console.log('✅ [createStory] Story found in query results!');
      } else {
        console.error('❌ [createStory] Story NOT found in query results!');
        console.log('🔍 [createStory] Available story IDs:', allStories.map(s => s.id));
      }
    } catch (queryError: any) {
      console.error('⚠️ [createStory] Could not query stories:', queryError);
      console.error('⚠️ [createStory] Query error code:', queryError.code);
      console.error('⚠️ [createStory] Query error message:', queryError.message);
    }
    
    return docRef.id;
  } catch (error: any) {
    console.error('❌ [createStory] Error creating story:', error);
    console.error('❌ [createStory] Error code:', error.code);
    console.error('❌ [createStory] Error message:', error.message);
    console.error('❌ [createStory] Full error:', JSON.stringify(error, null, 2));
    throw error;
  }
}

/**
 * Update an existing story
 */
export async function updateStory(storyId: string, updates: Partial<Story>): Promise<void> {
  try {
    const storyRef = doc(db, 'stories', storyId);
    await updateDoc(storyRef, {
      ...updates,
      updatedAt: Timestamp.now(),
    });
  } catch (error) {
    console.error('Error updating story:', error);
    throw error;
  }
}

/**
 * Delete a story
 */
export async function deleteStory(storyId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'stories', storyId));
  } catch (error) {
    console.error('Error deleting story:', error);
    throw error;
  }
}

/**
 * Upload an image to Firebase Storage
 */
export async function uploadImage(file: Blob, path: string): Promise<string> {
  try {
    const storageRef = ref(storage, path);
    await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(storageRef);
    return downloadURL;
  } catch (error) {
    console.error('Error uploading image:', error);
    throw error;
  }
}

/**
 * Get stories by category
 */
export async function getStoriesByCategory(category: string): Promise<Story[]> {
  try {
    const q = query(
      storiesCollection,
      where('category', '==', category),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate() || new Date(),
      updatedAt: doc.data().updatedAt?.toDate() || new Date(),
    })) as Story[];
  } catch (error) {
    console.error('Error fetching stories by category:', error);
    throw error;
  }
}


