# Firebase Configuration Guide

## 🔑 Getting Your Firebase Config Values

Based on your Firebase console, your project ID is: `storiesforkidsapp-6b6a7`

### Step 1: Get Your Firebase Config

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **StoriesForKidsApp**
3. Click the gear icon ⚙️ next to "Project Overview"
4. Select "Project settings"
5. Scroll down to "Your apps" section
6. If you don't have a web app yet:
   - Click "Add app" > Web icon (`</>`)
   - Register your app (nickname: "StoriesForKidsApp Web")
   - Copy the config values

### Step 2: Update Your Config

You have two options:

#### Option A: Environment Variables (Recommended)

1. Create a `.env` file in the root directory:
```bash
EXPO_PUBLIC_FIREBASE_API_KEY=AIza...
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=storiesforkidsapp-6b6a7.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=storiesforkidsapp-6b6a7
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=storiesforkidsapp-6b6a7.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
EXPO_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef
```

2. The `src/config/firebase.ts` file will automatically use these values.

#### Option B: Direct Config Update

Update `src/config/firebase.ts` directly with your values:

```typescript
const firebaseConfig = {
  apiKey: "AIza...",  // Your actual API key
  authDomain: "storiesforkidsapp-6b6a7.firebaseapp.com",
  projectId: "storiesforkidsapp-6b6a7",
  storageBucket: "storiesforkidsapp-6b6a7.appspot.com",
  messagingSenderId: "123456789",  // Your actual sender ID
  appId: "1:123456789:web:abcdef",  // Your actual app ID
};
```

### Step 3: Enable Firebase Services

Make sure these services are enabled:

1. **Authentication**
   - Go to Authentication > Sign-in method
   - Enable "Email/Password"
   - (Optional) Enable other providers

2. **Firestore Database**
   - Go to Firestore Database
   - Click "Create database"
   - Choose "Start in test mode" (we'll update rules later)
   - Select a location

3. **Storage**
   - Go to Storage
   - Click "Get started"
   - Start in test mode
   - Use same location as Firestore

### Step 4: Set Up Security Rules

1. Go to Firestore Database > Rules tab
2. Copy contents from `firestore.rules` file
3. Paste and click "Publish"

### Step 5: Create Indexes

1. Go to Firestore Database > Indexes tab
2. Import `firestore.indexes.json` or create manually
3. Wait for indexes to build (may take a few minutes)

## ✅ Verification

After setup, test your connection:

1. Run your app: `npm run web`
2. Check browser console for Firebase connection errors
3. Try creating a story (you'll need to set up auth first)

## 🔒 Security Notes

- Never commit `.env` file to git (already in `.gitignore`)
- Never expose your Firebase Admin SDK keys
- The config values shown here are safe for client-side use
- Always use security rules to protect your data


