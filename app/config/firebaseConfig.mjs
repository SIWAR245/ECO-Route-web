
import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, GoogleAuthProvider ,signInWithEmailAndPassword,sendPasswordResetEmail} from "firebase/auth";
import {getFirestore, writeBatch} from'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBUe4oaYItiK6vW9XbtHYW1KzUEMK_qYzM",
  authDomain: "pfeecoroute.firebaseapp.com",
  projectId: "pfeecoroute",
  storageBucket: "pfeecoroute.appspot.com",
  messagingSenderId: "45979391503",
  appId: "1:45979391503:web:459bc61e52104a73f8b57a",
  measurementId: "G-KFEN8LSN72"
};

export const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const db = getFirestore(app);

export { auth, googleProvider, db, createUserWithEmailAndPassword ,signInWithEmailAndPassword,sendPasswordResetEmail};