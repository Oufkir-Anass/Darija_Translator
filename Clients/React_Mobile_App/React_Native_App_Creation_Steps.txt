# React Native Mobile App – Creation Steps

## 1. Create the Project

We used Expo to create a new React Native project with the blank template.

```bash
npx create-expo-app@latest DarijaTranslatorMobile --template blank
```

## 2. Enter the Project Folder

```bash
cd DarijaTranslatorMobile
```

## 3. Install the Dependency

We installed the `base-64` package for Basic Authentication.

```bash
npm install base-64
```

## 4. Replace the Source Files

We replaced the original files with our project files:

- **App.js:** Contains the mobile application's interface and translation functionality.
- **index.js:** Registers the main App component and starts the application.

## 5. Run the Application

Start the Expo development server:

```bash
npx expo start
```

Scan the QR code using Expo Go or launch the Android Emulator.

**The React Native mobile application is now ready to use.**
