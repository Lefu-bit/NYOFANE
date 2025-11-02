import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCdaRzJWmB1oq91Klu3TjgjXRs1qlh1-xs",
  authDomain: "nyofane-6bf58.firebaseapp.com",
  projectId: "901018874NYOFANE-id",
  storageBucket: "nyofane-6bf58.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef123456789"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();