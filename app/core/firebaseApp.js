"use client"

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {getFirestore} from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCSZfH5m4-BpiYtPfKobXMqYG--bDpUSN0",
  authDomain: "assignment-aa85a.firebaseapp.com",
  projectId: "assignment-aa85a",
  storageBucket: "assignment-aa85a.firebasestorage.app",
  messagingSenderId: "544813129965",
  appId: "1:544813129965:web:16aaba4f0c60df8266ece4"
};



// Initialize Firebase
const app = initializeApp(firebaseConfig);
//enabled for the above app
export const authFeature = getAuth(app)

export const database = getFirestore(app)