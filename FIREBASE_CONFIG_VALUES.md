# Firebase Configuration Values

## ✅ Confirmed Values

Based on your Firebase Project Settings:

- **Project Name**: StoriesForKidsApp
- **Project ID**: storiesforkidsapp-6b6a7
- **Project Number**: 383403099366
- **Support Email**: david@togetheronmission.org
- **Auth Domain**: storiesforkidsapp-6b6a7.firebaseapp.com
- **Storage Bucket**: storiesforkidsapp-6b6a7.appspot.com

## ⚠️ Values Still Needed

To complete the Firebase configuration, you need to get your **web app** config values:

### How to Get Web App Config:

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll down to **"Your apps"** section
3. If you see a web app (icon: `</>`), click on it
4. If you don't have a web app yet:
   - Click **"Add app"** button
   - Click the **Web icon** (`</>`)
   - Nickname: "StoriesForKidsApp Web"
   - Click **Register app**
5. You'll see a config object. Copy these values:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyC...",  // ← Copy this (starts with "AIza")
  authDomain: "storiesforkidsapp-6b6a7.firebaseapp.com",
  projectId: "storiesforkidsapp-6b6a7",
  storageBucket: "storiesforkidsapp-6b6a7.appspot.com",
  messagingSenderId: "383403099366",  // ← Verify this matches your project number
  appId: "1:383403099366:web:..."  // ← Copy this (format: "1:PROJECT_NUMBER:web:...")
};
```

## 📝 Update Instructions

Once you have the web app config:

1. Open `src/config/firebase.ts`
2. Replace:
   - `"your-api-key"` with your actual `apiKey`
   - `"your-app-id"` with your actual `appId`
   - Verify `messagingSenderId` matches `383403099366` (or update if different)

3. Restart your app:
   ```bash
   npm run web
   ```

## 🔐 Alternative: Use Environment Variables

Create a `.env` file in the root directory:

```bash
EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSyC...your-actual-api-key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=storiesforkidsapp-6b6a7.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=storiesforkidsapp-6b6a7
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=storiesforkidsapp-6b6a7.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=383403099366
EXPO_PUBLIC_FIREBASE_APP_ID=1:383403099366:web:...your-actual-app-id
```

The config file will automatically use these values!

