// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey:import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "belly-book.firebaseapp.com",
  projectId: "belly-book",
  storageBucket: "belly-book.firebasestorage.app",
  messagingSenderId: "528048312645",
  appId: "1:528048312645:web:f780309d61d95cb8846e2c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app)
export{app,auth}