'use client';

// =================================================================================
// IMPORTANT: FIREBASE CONFIGURATION
// =================================================================================
// The `auth/api-key-not-valid` error is happening because the values below are
// still placeholders. You must replace them with your actual Firebase project
// configuration for the app to work.
//
// HOW TO GET YOUR CONFIG:
// 1. Go to the Firebase Console: https://console.firebase.google.com/
// 2. Select your project (or create a new one).
// 3. In the project overview, click the "</>" icon to add a web app (or select
//    an existing web app).
// 4. Find your app's configuration object (it looks just like the `firebaseConfig`
//    variable below).
// 5. Copy the values from your Firebase project and paste them here, replacing
//    all the "REPLACE_WITH_..." placeholders.
// =================================================================================

const firebaseConfig = {
  // IMPORTANT: REPLACE THIS WITH YOUR REAL FIREBASE API KEY
  apiKey: 'REPLACE_WITH_YOUR_API_KEY',
  
  // IMPORTANT: REPLACE THIS WITH YOUR REAL FIREBASE AUTH DOMAIN
  authDomain: 'REPLACE_WITH_YOUR_AUTH_DOMAIN',

  // IMPORTANT: REPLACE THIS WITH YOUR REAL FIREBASE PROJECT ID
  projectId: 'REPLACE_WITH_YOUR_PROJECT_ID',

  // IMPORTANT: REPLACE THIS WITH YOUR REAL FIREBASE STORAGE BUCKET
  storageBucket: 'REPLACE_WITH_YOUR_STORAGE_BUCKET',

  // IMPORTANT: REPLACE THIS WITH YOUR REAL FIREBASE MESSAGING SENDER ID
  messagingSenderId: 'REPLACE_WITH_YOUR_MESSAGING_SENDER_ID',

  // IMPORTANT: REPLACE THIS WITH YOUR REAL FIREBASE APP ID
  appId: 'REPLACE_WITH_YOUR_APP_ID',
};

// Do not edit the export statement below.
export { firebaseConfig };
