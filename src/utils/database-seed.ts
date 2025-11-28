/**
 * Database Seed Utility
 * 
 * Use this file to seed your Firestore database with sample data.
 * Run this manually or create a script to populate initial data.
 * 
 * IMPORTANT: This is for development/testing only!
 */

import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from '../config/firebase';

const sampleStories = [
  {
    title: 'The Magic Forest',
    content: `Once upon a time, in a magical forest far away, there lived a curious little rabbit named Luna. Luna loved to explore the forest and discover new things every day.

One sunny morning, Luna found a glowing stone near the old oak tree. As she touched it, the stone began to shimmer and sparkle, revealing a hidden path that led deep into the forest.

Following the path, Luna discovered a beautiful garden filled with flowers that sang melodies and trees that danced in the breeze. The garden was home to many friendly animals who welcomed Luna with open arms.

From that day forward, Luna visited the magical garden every day, making new friends and learning about the wonders of nature. And she lived happily ever after.`,
    authorId: 'sample-author-1',
    authorName: 'Storyteller',
    category: 'Adventure',
    ageRange: '3-5',
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  },
  {
    title: 'The Brave Little Mouse',
    content: `In a cozy little house, there lived a tiny mouse named Pip. Pip was smaller than all the other mice, but he had the biggest heart.

One day, a big cat came to the house and scared all the mice away. But Pip didn't run. Instead, he came up with a clever plan. He found a bell and tied it to a string, then hung it from the door.

When the cat tried to enter, the bell would ring, warning all the mice. The cat was so surprised by Pip's bravery that it decided to find a friendlier place to live.

From that day on, Pip was known as the bravest mouse in the house, and all the other mice looked up to him.`,
    authorId: 'sample-author-1',
    authorName: 'Storyteller',
    category: 'Courage',
    ageRange: '4-6',
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  },
  {
    title: 'The Friendly Dragon',
    content: `Deep in the mountains, there lived a dragon named Sparkle. Unlike other dragons, Sparkle didn't breathe fire - she breathed sparkles and rainbows!

All the other dragons were afraid of Sparkle because she was different. But Sparkle didn't let that stop her from being kind.

One day, a lost little bird flew into Sparkle's cave. Instead of being scared, Sparkle helped the bird find its way home. The bird told all its friends about the friendly dragon.

Soon, animals from all over came to visit Sparkle. They discovered that being different was what made Sparkle special. And Sparkle learned that true friendship comes from being yourself.`,
    authorId: 'sample-author-2',
    authorName: 'Adventure Writer',
    category: 'Friendship',
    ageRange: '5-7',
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  },
];

/**
 * Seed the database with sample stories
 * 
 * WARNING: This will create documents in your Firestore database.
 * Make sure you're connected to the correct Firebase project!
 */
export async function seedDatabase() {
  try {
    console.log('Starting database seed...');
    
    const storiesRef = collection(db, 'stories');
    const promises = sampleStories.map(story => addDoc(storiesRef, story));
    
    const docRefs = await Promise.all(promises);
    
    console.log(`✅ Successfully created ${docRefs.length} sample stories!`);
    docRefs.forEach((ref, index) => {
      console.log(`  - ${sampleStories[index].title} (ID: ${ref.id})`);
    });
    
    return docRefs;
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

/**
 * To use this function:
 * 
 * 1. Import it in your app temporarily:
 *    import { seedDatabase } from './src/utils/database-seed';
 * 
 * 2. Call it once (e.g., in App.tsx or a test screen):
 *    seedDatabase();
 * 
 * 3. Remove the import and call after seeding
 * 
 * OR create a temporary script:
 *    npx ts-node seed.ts
 */


