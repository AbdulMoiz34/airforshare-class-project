import { initializeApp } from "firebase/app";
import { getFirestore, doc, addDoc, collection, onSnapshot, query, updateDoc } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAet_lbyKzpVjrWFhA4soSNiK1nO3igvSI",
    authDomain: "airforshare-245dd.firebaseapp.com",
    projectId: "airforshare-245dd",
    storageBucket: "airforshare-245dd.firebasestorage.app",
    messagingSenderId: "802697898885",
    appId: "1:802697898885:web:7c156d78cc40db2db2f2ec",
    measurementId: "G-DKM4LB07TY"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);


export {
    db,
    addDoc,
    doc,
    collection,
    onSnapshot,
    query,
    updateDoc
};
