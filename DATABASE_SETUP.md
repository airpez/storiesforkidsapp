# Firestore Database Setup Guide

## 📊 Database Structure

Your Firestore database uses the following collections:

### 1. **stories** Collection (Main Collection)

This is where all stories are stored.

**Document Structure:**
```typescript
{
  title: string              // Story title (required)
  content: string            // Story content/text (required)
  authorId: string           // Firebase Auth UID of the author (required)
  authorName?: string        // Display name of the author (optional)
  createdAt: Timestamp       // When story was created (auto-generated)
  updatedAt: Timestamp       // When story was last updated (auto-generated)
  coverImageUrl?: string      // URL to cover image (optional)
  category?: string           // Story category e.g., "Adventure", "Friendship" (optional)
  ageRange?: string           // Target age range e.g., "3-5", "6-8" (optional)
}
```

**Example Document:**
```json
{
  "title": "The Magic Forest",
  "content": "Once upon a time...",
  "authorId": "user123",
  "authorName": "Storyteller",
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-15T10:00:00Z",
  "category": "Adventure",
  "ageRange": "3-5",
  "coverImageUrl": "https://..."
}
```

### 2. **users** Collection (Optional)

Store additional user profile data beyond Firebase Auth.

**Document Structure:**
```typescript
{
  email: string
  displayName?: string
  createdAt: Timestamp
  bio?: string
  favoriteStories?: string[]  // Array of story IDs
}
```

### 3. **categories** Collection (Optional)

Predefined categories for stories.

**Document Structure:**
```typescript
{
  name: string
  description?: string
  icon?: string
}
```

## 🔒 Security Rules Setup

1. Go to Firebase Console > Firestore Database > Rules tab
2. Copy the contents of `firestore.rules` file
3. Paste into the Rules editor
4. Click "Publish"

**What the rules do:**
- ✅ Anyone can read stories (public stories)
- ✅ Only authenticated users can create stories
- ✅ Only story authors can update/delete their own stories
- ✅ Users can manage their own profile data

## 📑 Indexes Setup

1. Go to Firebase Console > Firestore Database > Indexes tab
2. Click "Import" or manually create indexes
3. Use the `firestore.indexes.json` file as reference

**Indexes needed:**
- `category` + `createdAt` (for filtering by category)
- `authorId` + `createdAt` (for user's stories)
- `ageRange` + `createdAt` (for filtering by age)

## 🚀 Quick Start: Create Your First Story

### Option 1: Via Firebase Console

1. Go to Firestore Database > Data tab
2. Click "+ Start collection"
3. Collection ID: `stories`
4. Click "Add document"
5. Add fields:
   - `title` (string): "My First Story"
   - `content` (string): "Once upon a time..."
   - `authorId` (string): "test-author-id"
   - `authorName` (string): "Test Author"
   - `category` (string): "Adventure"
   - `createdAt` (timestamp): Click timestamp icon, select "now"
   - `updatedAt` (timestamp): Click timestamp icon, select "now"
6. Click "Save"

### Option 2: Via Your App

Once you've set up Firebase Authentication:
1. Sign in to your app
2. Go to "Create Story" tab
3. Fill in the form
4. Click "Save Story"
5. The story will be automatically saved to Firestore

## 🔍 Testing Queries

After creating some stories, you can test queries:

**Get all stories:**
```typescript
import { getAllStories } from './src/utils/firebase-helpers';
const stories = await getAllStories();
```

**Get story by ID:**
```typescript
import { getStoryById } from './src/utils/firebase-helpers';
const story = await getStoryById('story-id-here');
```

**Get stories by category:**
```typescript
import { getStoriesByCategory } from './src/utils/firebase-helpers';
const adventureStories = await getStoriesByCategory('Adventure');
```

## 📝 Next Steps

1. ✅ Set up Firestore security rules
2. ✅ Create indexes for better query performance
3. ✅ Enable Firebase Authentication
4. ✅ Test creating a story via the app
5. ✅ Update `HomeScreen.tsx` to fetch real data from Firestore

## 🐛 Troubleshooting

**"Missing or insufficient permissions" error:**
- Check that security rules are published
- Verify user is authenticated (for create/update/delete)

**"Index required" error:**
- Go to Indexes tab and create the required index
- Wait for index to build (can take a few minutes)

**Stories not showing:**
- Check that `createdAt` and `updatedAt` are Timestamp types, not strings
- Verify queries match your data structure


