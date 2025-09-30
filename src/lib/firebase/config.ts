'use client';

// =================================================================================
// IMPORTANT: FIREBASE CONFIGURATION
// =================================================================================
// The application is failing because the configuration values below are still
// placeholders. You MUST replace them with your actual Firebase project's
// configuration for the app to work.
//
// HOW TO GET YOUR FIREBASE CONFIGURATION:
//
// 1. Go to the Firebase Console:
//    https://console.firebase.google.com/
//
// 2. Select your project.
//    (If you don't have one, create one).
//
// 3. In the main project page, click the "Project Overview" gear icon on the
//    left sidebar, then select "Project settings".
//
// 4. In the "General" tab, scroll down to the "Your apps" section.
//
// 5. Look for a web app ("</>").
//    (If you don't have one, click "Add app", select the web platform "</>",
//    give your app a nickname, and register it).
//
// 6. In your web app's settings, find the "Firebase SDK snippet" section and
//    select the "Config" option.
//
// 7. You will see a code block that looks like this:
//
//    const firebaseConfig = {
//      apiKey: "AIz...",
//      authDomain: "your-project-id.firebaseapp.com",
//      projectId: "your-project-id",
//      storageBucket: "your-project-id.appspot.com",
//      messagingSenderId: "123...",
//      appId: "1:123...:web:abc...",
//      measurementId: "G-..."
//    };
//
// 8. Copy EACH value from YOUR project's config and paste it into the
//    `firebaseConfig` object below, replacing the "REPLACE_WITH_..."
//    placeholders. ALL VALUES ARE REQUIRED.
//
// =================================================================================

const firebaseConfig = {
  // Found in your Firebase project settings.
  apiKey: "REPLACE_WITH_YOUR_API_KEY",

  // Should look like: your-project-id.firebaseapp.com
  authDomain: "REPLACE_WITH_YOUR_AUTH_DOMAIN",

  // Your unique project identifier.
  projectId: "REPLACE_WITH_YOUR_PROJECT_ID",

  // Should look like: your-project-id.appspot.com
  storageBucket: "REPLACE_WITH_YOUR_STORAGE_BUCKET",

  // A unique numeric ID.
  messagingSenderId: "REPLACE_WITH_YOUR_MESSAGING_SENDER_ID",

  // Should start with "1:" and look like: 1:123...:web:abc...
  appId: "REPLACE_WITH_YOUR_APP_ID",

  // Optional, for Google Analytics. Should start with "G-".
  measurementId: "REPLACE_WITH_YOUR_MEASUREMENT_ID"
};

// Do not edit the export statement below.
export { firebaseConfig };
