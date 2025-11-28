# Quick Guide: Get Your Firebase Config

## Step 1: Get Your Firebase Config Values

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **StoriesForKidsApp** (storiesforkidsapp-6b6a7)
3. Click the **gear icon** ⚙️ next to "Project Overview"
4. Click **Project settings**
5. Scroll down to **"Your apps"** section
6. If you see a web app already, click on it. If not:
   - Click **"Add app"** button
   - Click the **Web icon** (`</>`)
   - Give it a nickname: "StoriesForKidsApp Web"
   - Click **Register app**
7. You'll see your config values. Copy them!

## Step 2: Update Your Config File

Open `src/config/firebase.ts` and replace the placeholder values:

```typescript
const firebaseConfig = {
  apiKey: "AIza...",  // ← Your actual API key from Firebase Console
  authDomain: "storiesforkidsapp-6b6a7.firebaseapp.com",  // ← Already correct
  projectId: "storiesforkidsapp-6b6a7",  // ← Already correct
  storageBucket: "storiesforkidsapp-6b6a7.appspot.com",  // ← Already correct
  messagingSenderId: "123456789",  // ← Your actual sender ID
  appId: "1:123456789:web:abcdef",  // ← Your actual app ID
};
```

## Step 3: Enable Authentication Methods

**This is REQUIRED!** Authentication won't work until you enable it:

1. In Firebase Console, click **Authentication** in the left sidebar
2. Click **Get Started** (if you haven't enabled it yet)
3. Click the **Sign-in method** tab
4. Enable **Email/Password**:
   - Click on "Email/Password"
   - Toggle **Enable** to ON
   - Click **Save**
5. Enable **Google**:
   - Click on "Google"
   - Toggle **Enable** to ON
   - Select your support email
   - Click **Save**

## Step 4: Test It!

After updating the config and enabling auth:
1. Restart your app: `npm run web`
2. Try signing up with email/password
3. Check Firebase Console > Authentication > Users to see if your user was created

## Troubleshooting

**"Firebase: Error (auth/operation-not-allowed)"**
- You forgot to enable Email/Password or Google in Firebase Console
- Go back to Step 3 and enable them

**"Firebase: Error (auth/invalid-api-key)"**
- Your API key is wrong
- Double-check you copied the correct values from Firebase Console

**Nothing happens when clicking Sign In**
- Check browser console for errors
- Make sure you updated the config file with real values

