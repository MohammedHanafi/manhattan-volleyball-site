// Paste your Firebase settings here (SETUP.md, step 5), then save and upload this file again.
// These values are not passwords. They only say which Firebase project to talk to;
// the rules in firestore.rules decide who can read or write what.
window.VBL_CONFIG = {
  firebase: {
    apiKey: "PASTE-API-KEY",
    authDomain: "PASTE-PROJECT-ID.firebaseapp.com",
    projectId: "PASTE-PROJECT-ID",
    storageBucket: "PASTE-PROJECT-ID.firebasestorage.app",
    messagingSenderId: "PASTE-SENDER-ID",
    appId: "PASTE-APP-ID"
  },
  // The exact email of the organiser account you create in step 3. Lower or upper case does not matter.
  ORGANISER_EMAIL: "organiser@example.com"
};
