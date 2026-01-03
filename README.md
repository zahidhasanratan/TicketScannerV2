# ESCANNER - Ticket Scanner

React Native version of the Ticket Scanner app.

## Description

This is a React Native mobile application for scanning and verifying tickets. It provides:

- User authentication with User ID and Password
- Barcode/QR Code scanning functionality
- Ticket verification via API
- Entry list viewing
- Beautiful splash screen with animated GIF

## Features

1. **Splash Screen**: Animated splash screen displayed for 3 seconds on app launch
2. **Login Screen**: Secure user authentication
3. **Home Screen**: 
   - Barcode scanning interface
   - Manual barcode entry
   - Verification functionality
   - Bottom navigation bar
4. **Entry List Screen**: View all scanned entries with booth information
5. **Logout**: Secure logout functionality

## Installation

1. Install dependencies:
```bash
npm install
```

2. Run the app with Expo:
```bash
# Start Expo development server
npx expo start

# Or use npm script
npm start

# For Android
npm run android
# or
npx expo start --android

# For iOS
npm run ios
# or
npx expo start --ios
```

**Note**: This is an Expo project. You can use Expo Go app on your phone to test, or build native apps using EAS Build.

## Project Structure

```
reactnative/
├── src/
│   ├── screens/
│   │   ├── SplashScreen.js
│   │   ├── LoginScreen.js
│   │   ├── HomeScreen.js
│   │   └── EntryListScreen.js
│   └── components/
├── assets/
│   └── scanner.gif
├── App.js
├── index.js
└── package.json
```

## API Endpoints

The app uses the following API endpoints:

- Login: `https://backup.zahid.com.bd/Junior/booth1/login.php`
- Verify Barcode: `https://backup.zahid.com.bd/Junior/booth1/check.php`
- Fetch Entries: `https://backup.zahid.com.bd/Junior/booth1/fetch_data.php`

## Dependencies

- Expo SDK ~51.0.0
- React Native 0.74.5
- React Navigation
- Expo Camera (for barcode/QR scanning)
- Axios for HTTP requests
- Expo Vector Icons

## Requirements

- Node.js >= 16
- React Native development environment set up
- Android Studio (for Android development)
- Xcode (for iOS development)

## Notes

- Make sure to configure camera permissions in AndroidManifest.xml and Info.plist
- The app requires internet connection to function properly

