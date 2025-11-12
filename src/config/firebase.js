import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
    apiKey: "AIzaSyCFxxF6h4nPHf_J5RqluUw5eBnwid3SyUc",
    authDomain: "native-app-43495.firebaseapp.com",
    projectId: "native-app-43495",
    storageBucket: "native-app-43495.firebasestorage.app",
    messagingSenderId: "770894677631",
    appId: "1:770894677631:web:95d945efa561b05328a14a"
};


const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app)
