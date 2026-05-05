import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDfFd87JukSkB1v-jAs2bLVG-OlKNJ4w5k",
  authDomain: "trc-portal-3b6de.firebaseapp.com",
  projectId: "trc-portal-3b6de",
  storageBucket: "trc-portal-3b6de.firebasestorage.app",
  messagingSenderId: "608154775398",
  appId: "1:608154775398:web:71a7b6d7cb7729c465a2a7"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
