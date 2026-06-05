import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBCkzUg0PK96EaK_ape7DvNrk6oH0GA73U",
  authDomain: "job-portal-eadc2.firebaseapp.com",
  projectId: "job-portal-eadc2",
  storageBucket: "job-portal-eadc2.firebasestorage.app",
  messagingSenderId: "668598699446",
  appId: "1:668598699446:web:2919bc29f0d30818a52d17",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
