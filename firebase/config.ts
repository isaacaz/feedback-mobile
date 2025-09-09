import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBQKayYC6oIlZYCEMrtmq0DgOo833ypkzM",
  authDomain: "secac-2ad66.firebaseapp.com",
  projectId: "secac-2ad66",
  storageBucket: "secac-2ad66.appspot.com",
  messagingSenderId: "310195200151",
  appId: "1:310195200151:web:a480904dc973e3cd2e49d2",
  measurementId: "G-KYG7H4GJXV",
};

export const FirebaseApp = initializeApp(firebaseConfig);
export const FirebaseDB = getFirestore(FirebaseApp);
