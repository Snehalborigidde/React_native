import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAgyUb7tZO52Tr053PrEp72BSZzzX_1RqQ",
  authDomain: "grocery-app-7c975.firebaseapp.com",
  projectId: "grocery-app-7c975",
  storageBucket: "grocery-app-7c975.firebasestorage.app",
  messagingSenderId: "265939116273",
  appId: "1:265939116273:web:0aece9de19208be4904950",
  measurementId: "G-0R2FVMLPKX"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);