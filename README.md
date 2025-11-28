# Stories for Kids App

A cross-platform React Native application built with Expo that works seamlessly on iOS, Android, and Web. This app allows users to read and create stories for children.

## 🚀 Features

- **Cross-Platform**: Works on iOS, Android, and Web with a single codebase
- **React Native**: Built with React Native and Expo for native performance
- **Firebase Integration**: Backend powered by Firebase (Auth, Firestore, Storage)
- **Modern UI**: Beautiful, mobile-first design using NativeWind (Tailwind CSS for React Native)
- **TypeScript**: Full type safety throughout the application
- **Navigation**: Smooth navigation with React Navigation

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (installed globally or via npx)
- Firebase account (for backend services)
- iOS Simulator (for iOS development on macOS)
- Android Studio (for Android development)

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Firebase

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication (Email/Password)
3. Create a Firestore database
4. Enable Storage
5. Copy your Firebase configuration

### 3. Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
EXPO_PUBLIC_FIREBASE_API_KEY=your-api-key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your-auth-domain
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your-storage-bucket
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id
EXPO_PUBLIC_FIREBASE_APP_ID=your-app-id
```

Or update `src/config/firebase.ts` directly with your Firebase config.

### 4. Run the App

#### Web
```bash
npm run web
```

#### iOS (requires macOS)
```bash
npm run ios
```

#### Android
```bash
npm run android
```

#### Start Expo Dev Server
```bash
npm start
```

Then press:
- `w` for web
- `i` for iOS simulator
- `a` for Android emulator

## 📁 Project Structure

```
StoriesForKidsApp/
├── src/
│   ├── components/       # Reusable React Native components
│   ├── screens/          # Screen components
│   ├── navigation/       # Navigation configuration
│   ├── config/           # Firebase and app configuration
│   ├── utils/            # Utility functions
│   └── types/            # TypeScript type definitions
├── assets/               # Images, fonts, and other assets
├── App.tsx               # Main app component
├── global.css            # Tailwind CSS styles
└── package.json          # Dependencies and scripts
```

## 🎨 Styling

This project uses **NativeWind** (Tailwind CSS for React Native) for styling. You can use Tailwind utility classes directly in your components:

```tsx
<View className="flex-1 bg-white p-4">
  <Text className="text-2xl font-bold text-gray-800">Hello World</Text>
</View>
```

## 📱 Building for Production

### Web Build

```bash
npx expo export:web
```

The built files will be in the `web-build` directory.

### iOS Build

```bash
npx expo build:ios
```

Or use EAS Build:
```bash
eas build --platform ios
```

### Android Build

```bash
npx expo build:android
```

Or use EAS Build:
```bash
eas build --platform android
```

## 🚀 Deployment

### Web Deployment

Deploy the `web-build` folder to any static hosting service:
- Vercel
- Netlify
- Firebase Hosting
- AWS S3 + CloudFront

### Mobile App Deployment

1. **iOS**: Submit to App Store via App Store Connect
2. **Android**: Submit to Google Play Store

For easier deployment, consider using [EAS (Expo Application Services)](https://docs.expo.dev/build/introduction/).

## 🔧 Key Technologies

- **Expo**: React Native framework
- **React Navigation**: Navigation library
- **Firebase**: Backend services (Auth, Firestore, Storage)
- **NativeWind**: Tailwind CSS for React Native
- **TypeScript**: Type-safe JavaScript

## 📝 Code Style

- **Components**: PascalCase (e.g., `UserProfile.tsx`)
- **Files/Directories**: kebab-case (e.g., `user-profile.tsx`, `user-authentication/`)
- **Variables/Functions**: camelCase (e.g., `isUserLoggedIn`, `getUserData`)
- **Functional Components**: Use functional components and hooks

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test on all platforms (web, iOS, Android)
4. Submit a pull request

## 📄 License

[Your License Here]

## 🆘 Troubleshooting

### Metro bundler issues
```bash
npx expo start --clear
```

### NativeWind styles not working
Make sure `metro.config.js` is properly configured and restart the dev server.

### Firebase connection issues
Verify your Firebase config values and ensure your Firebase project has the necessary services enabled.


