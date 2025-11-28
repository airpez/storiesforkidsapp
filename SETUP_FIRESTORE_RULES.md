# Setup Firestore Security Rules - URGENT!

Your stories aren't saving because Firestore security rules haven't been configured yet.

## Quick Fix (2 minutes):

### Step 1: Go to Firestore Rules
1. In Firebase Console, click **Firestore Database** in the left sidebar
2. Click the **Rules** tab (next to "Data" tab)

### Step 2: Copy and Paste Rules
1. Open the file `firestore.rules` in your project
2. Copy ALL the contents
3. Paste into the Rules editor in Firebase Console
4. Click **Publish** button

### Step 3: Test Again
1. Go back to your app
2. Try creating a story again
3. Check Firestore Database > Data tab - you should see your story!

## What the Rules Do:

- ✅ Anyone can read stories (public)
- ✅ Only logged-in users can create stories
- ✅ Only story authors can update/delete their own stories

## If You See Errors:

Check the browser console (F12) for error messages. Common errors:
- "Missing or insufficient permissions" = Rules not published yet
- "Permission denied" = User not logged in

## Temporary Test Mode (NOT for production):

If you want to test quickly, you can temporarily use test mode:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.time < timestamp.date(2025, 12, 31);
    }
  }
}
```

⚠️ **WARNING**: This allows anyone to read/write. Only use for testing!

