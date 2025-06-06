
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    // apiKey: import.meta.env.VITE_apiKey,
    // authDomain: import.meta.env.VITE_authDomain,
    // projectId: import.meta.env.VITE_projectId,
    // storageBucket: import.meta.env.VITE_storageBucket,
    // messagingSenderId: import.meta.env.VITE_messagingSenderId,
    // appId: import.meta.env.VITE_appId,
    apiKey: "AIzaSyDx0rRJP2GFvSMgymLaOeoE3I64_z-P3mE",
    authDomain: "assingment-11-491c4.firebaseapp.com",
    projectId: "assingment-11-491c4",
    storageBucket: "assingment-11-491c4.firebasestorage.app",
    messagingSenderId: "732045494107",
    appId: "1:732045494107:web:26ff063b17de357ecdbc7e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);