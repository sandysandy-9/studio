'use client';

// =================================================================================
// !!!!!!!!!!!!!!!!!!!!!!!!!!!!! IMPORTANT - PLEASE READ !!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// =================================================================================
//
// YOUR APPLICATION IS NOT WORKING BECAUSE OF THIS FILE.
//
// The Firebase configuration below is using placeholder values. You MUST replace
// them with the actual configuration values from YOUR Firebase project for the
// application to connect to Firebase and for authentication to work.
//
// =================================================================================
// HOW TO GET YOUR FIREBASE CONFIGURATION:
// =================================================================================
//
// 1.  **Go to the Firebase Console:**
//     Open this URL in your browser: https://console.firebase.google.com/
//
// 2.  **Select your project** from the list.
//
// 3.  **Navigate to Project Settings:**
//     - Click the gear icon (⚙️) next to "Project Overview" in the top-left sidebar.
//     - Select "Project settings" from the dropdown menu.
//
// 4.  **Find Your Web App:**
//     - In the "General" tab, scroll down to the "Your apps" section.
//     - Click on the name of your web app (it usually has an icon like `</>`).
//
// 5.  **Get the Configuration Object:**
//     - In the "Firebase SDK snippet" section, select the "Config" option.
//     - A code block will appear, starting with `const firebaseConfig = { ... };`
//
// 6.  **Copy and Paste EACH Value:**
//     - You need to copy every value from YOUR Firebase project's config object
//       and paste it into the `firebaseConfig` object below.
//     - **REPLACE EVERY `REPLACE_WITH_YOUR_...` STRING.**
//
// =================================================================================

const firebaseConfig = {
  // 1. COPY & PASTE your `apiKey` here.
  // It's a long string of letters and numbers.
  apiKey: "REPLACE_WITH_YOUR_API_KEY",

  // 2. COPY & PASTE your `authDomain` here.
  // It looks like: your-project-id.firebaseapp.com
  authDomain: "REPLACE_WITH_YOUR_AUTH_DOMAIN",

  // 3. COPY & PASTE your `projectId` here.
  // This is your unique project identifier.
  projectId: "REPLACE_WITH_YOUR_PROJECT_ID",

  // 4. COPY & PASTE your `storageBucket` here.
  // It looks like: your-project-id.appspot.com
  storageBucket: "REPLACE_WITH_YOUR_STORAGE_BUCKET",

  // 5. COPY & PASTE your `messagingSenderId` here.
  // This is a unique numeric ID.
  messagingSenderId: "REPLACE_WITH_YOUR_MESSAGING_SENDER_ID",

  // 6. COPY & PASTE your `appId` here.
  // It starts with "1:" and looks like: 1:123...:web:abc...
  appId: "REPLACE_WITH_YOUR_APP_ID",

  // 7. COPY & PASTE your `measurementId` here (optional, for Google Analytics).
  // It starts with "G-".
  measurementId: "REPLACE_WITH_YOUR_MEASUREMENT_ID"
};

// Do not edit the export statement below.
export { firebaseConfig };
