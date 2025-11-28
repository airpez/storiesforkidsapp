# Firebase Authentication Setup Guide

This guide will walk you through setting up Email/Password and Google Sign-In authentication in Firebase Console.

## 📋 Step-by-Step Setup

### Step 1: Enable Authentication in Firebase Console

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **StoriesForKidsApp**
3. Click **Authentication** in the left sidebar
4. Click **Get Started** (if you haven't enabled it yet)

### Step 2: Enable Email/Password Authentication

1. In the Authentication page, click on the **Sign-in method** tab
2. Find **Email/Password** in the list
3. Click on it
4. Toggle **Enable** to ON
5. (Optional) Enable **Email link (passwordless sign-in)** if you want passwordless authentication
6. Click **Save**

✅ **Email/Password authentication is now enabled!**

### Step 3: Enable Google Sign-In

1. Still in the **Sign-in method** tab
2. Find **Google** in the list
3. Click on it
4. Toggle **Enable** to ON
5. You'll see a form with:
   - **Project support email**: Select your email (usually auto-filled)
   - **Project public-facing name**: Your project name (StoriesForKidsApp)
6. Click **Save**

✅ **Google Sign-In is now enabled!**

**Note**: For web apps, Firebase automatically handles Google OAuth. No additional OAuth client setup is needed for web.

### Step 4: (Optional) Configure Authorized Domains

For web apps, Firebase automatically allows:
- `localhost` (for development)
- Your Firebase project domain

To add custom domains:
1. In Authentication > Settings
2. Scroll to **Authorized domains**
3. Click **Add domain**
4. Enter your domain (e.g., `yourdomain.com`)

### Step 5: Test Authentication

Your app is now ready to use authentication! Test it:

1. **Email/Password Sign Up**:
   - Open your app
   - Go to Sign Up screen
   - Enter email and password
   - Click "Sign Up"
   - Check Firebase Console > Authentication > Users to see the new user

2. **Email/Password Sign In**:
   - Use the credentials you just created
   - Sign in successfully

3. **Google Sign-In (Web)**:
   - Click "Sign in with Google"
   - A popup will appear
   - Select your Google account
   - Grant permissions
   - You'll be signed in!

## 🔒 Security Settings

### Email Verification (Optional)

To require email verification:

1. Go to Authentication > Settings
2. Under **Email templates**, you can customize verification emails
3. In your app code, you can send verification emails:
```typescript
import { sendEmailVerification } from 'firebase/auth';
await sendEmailVerification(user);
```

### Password Reset

Password reset is automatically enabled. Users can reset passwords via:
- Firebase Console > Authentication > Users > Reset password
- Or implement password reset in your app

## 📱 Native App Setup (iOS/Android)

For Google Sign-In on native apps, you need additional setup:

### iOS Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create OAuth 2.0 credentials
3. Add iOS bundle ID
4. Download `GoogleService-Info.plist`
5. Add to your Expo project

### Android Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create OAuth 2.0 credentials
3. Add Android package name and SHA-1 fingerprint
4. Add credentials to your Firebase project

**Note**: For now, the app uses email/password on native. Google Sign-In on native requires additional configuration.

## 🧪 Testing Checklist

- [ ] Email/Password sign up works
- [ ] Email/Password sign in works
- [ ] Google Sign-In works (web)
- [ ] Sign out works
- [ ] Users appear in Firebase Console
- [ ] Protected routes require authentication
- [ ] User profile displays correctly

## 🐛 Troubleshooting

### "Email already in use"
- User already exists, use Sign In instead

### "Invalid email"
- Check email format

### "Weak password"
- Password must be at least 6 characters

### Google Sign-In popup blocked
- Check browser popup settings
- Ensure Firebase domain is authorized

### "Operation not allowed"
- Check that Email/Password or Google is enabled in Firebase Console

## 📚 Next Steps

After authentication is working:

1. **Update Firestore Rules**: Ensure rules check `request.auth.uid`
2. **Create User Profiles**: Store additional user data in Firestore
3. **Add Email Verification**: Require verified emails for certain actions
4. **Implement Password Reset**: Add "Forgot Password" functionality
5. **Add More Providers**: Facebook, Twitter, Apple Sign-In, etc.

## 🔗 Useful Links

- [Firebase Auth Documentation](https://firebase.google.com/docs/auth)
- [Firebase Auth Web Guide](https://firebase.google.com/docs/auth/web/start)
- [Google Sign-In Setup](https://firebase.google.com/docs/auth/web/google-signin)

