# Update Firebase Config - Quick Guide

## Step 1: Get Your Firebase Config

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **StoriesForKidsApp**
3. Click the **gear icon** ⚙️ next to "Project Overview"
4. Click **Project settings**
5. Scroll down to **"Your apps"** section
6. If you see a web app, click on it. If not:
   - Click **"Add app"** → Web icon (`</>`)
   - Nickname: "StoriesForKidsApp Web"
   - Click **Register app**
7. You'll see a config object like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyC...",  // ← Copy this
  authDomain: "storiesforkidsapp-6b6a7.firebaseapp.com",
  projectId: "storiesforkidsapp-6b6a7",
  storageBucket: "storiesforkidsapp-6b6a7.appspot.com",
  messagingSenderId: "123456789",  // ← Copy this
  appId: "1:123456789:web:abcdef123456"  // ← Copy this
};
```

## Step 2: Update src/config/firebase.ts

Open `src/config/firebase.ts` and replace these three values:

1. **apiKey**: Replace `"your-api-key"` with your actual API key (starts with "AIza...")
2. **messagingSenderId**: Replace `"your-messaging-sender-id"` with your actual sender ID (numbers)
3. **appId**: Replace `"your-app-id"` with your actual app ID (format: "1:123456789:web:...")

The other values (authDomain, projectId, storageBucket) should already be correct.

## Step 3: Restart Your App

After updating:
```bash
# Stop the server (Ctrl+C)
npm run web
```

## Example of Updated Config

Your `firebaseConfig` should look like this (with YOUR actual values):

```typescript
const firebaseConfig = {
  apiKey: "AIzaSyC1234567890abcdefghijklmnopqrstuvwxyz",  // ← Your real API key
  authDomain: "storiesforkidsapp-6b6a7.firebaseapp.com",
  projectId: "storiesforkidsapp-6b6a7",
  storageBucket: "storiesforkidsapp-6b6a7.appspot.com",
  messagingSenderId: "123456789012",  // ← Your real sender ID
  appId: "1:123456789012:web:abcdef1234567890",  // ← Your real app ID
};
```

## Alternative: Use Environment Variables

Instead of hardcoding, you can use a `.env` file:

1. Create `.env` in the root directory:
```
EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSyC...
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=storiesforkidsapp-6b6a7.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=storiesforkidsapp-6b6a7
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=storiesforkidsapp-6b6a7.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
EXPO_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdef1234567890
```

2. The config file will automatically use these values!

