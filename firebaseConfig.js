// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyARloOW3jwQo0HEssQWKfMtQOMnpoOS4go",
  authDomain: "expo-native-f42b0.firebaseapp.com",
  projectId: "expo-native-f42b0",
  storageBucket: "expo-native-f42b0.firebasestorage.app",
  messagingSenderId: "70949053946",
  appId: "1:70949053946:web:31224a2eb1b856ea5ef043"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
