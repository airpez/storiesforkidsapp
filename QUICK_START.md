# Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Firebase
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication (Email/Password)
4. Create a Firestore database
5. Enable Storage
6. Copy your Firebase config and update `src/config/firebase.ts`

### Step 3: Run the App

**For Web:**
```bash
npm run web
```

**For iOS (macOS only):**
```bash
npm run ios
```

**For Android:**
```bash
npm run android
```

**Or start Expo Dev Server:**
```bash
npm start
```
Then press `w` for web, `i` for iOS, or `a` for Android.

## 📱 What You Get

- ✅ Cross-platform app (iOS, Android, Web)
- ✅ Firebase integration ready
- ✅ Navigation with tabs and stack
- ✅ Beautiful UI with NativeWind (Tailwind CSS)
- ✅ TypeScript for type safety
- ✅ Basic screens: Home, Story Detail, Create Story, Profile

## 🎯 Next Steps

1. **Connect to Firebase**: Update Firebase config in `src/config/firebase.ts`
2. **Add Authentication**: Implement sign in/sign up flows
3. **Fetch Real Data**: Replace mock data with Firebase queries
4. **Add Features**: Images, categories, favorites, etc.
5. **Style It**: Customize colors and styles in `tailwind.config.js`

## 🐛 Troubleshooting

**Metro bundler cache issues:**
```bash
npx expo start --clear
```

**NativeWind styles not working:**
- Make sure `metro.config.js` exists
- Restart the dev server
- Check `global.css` is imported in `App.tsx`

**Firebase errors:**
- Verify Firebase config values
- Check Firebase services are enabled
- Ensure Firestore rules allow read/write


