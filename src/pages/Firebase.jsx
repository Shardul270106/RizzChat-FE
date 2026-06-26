// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDvzzWEuD3ZmOVMh8dH66m8WIG8MeMD0Wk",
  authDomain: "auth-2701.firebaseapp.com",
  projectId: "auth-2701",
  storageBucket: "auth-2701.firebasestorage.app",
  messagingSenderId: "397865046512",
  appId: "1:397865046512:web:575a73198c47fa19ab0d35",
  measurementId: "G-C30HG1T69Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;
