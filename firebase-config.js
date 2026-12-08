// 1) Create a Firebase project at https://console.firebase.google.com/
// 2) Register a Web App and paste its config values below.
// 3) Enable Authentication > Sign-in method > Anonymous.
// 4) Create a Cloud Firestore database.
// Leave enabled=false to use this browser's local storage only.
export const firebaseSettings = {
  enabled: false,
  config: {
    apiKey: "PASTE_API_KEY_HERE",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    appId: "PASTE_APP_ID_HERE"
  }
};
