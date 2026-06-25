// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";
// กำหนดค่า Firebase config (แทนค่าจริงจาก Firebase Console)
const firebaseConfig = {
  apiKey: "AIzaSyCv1x0bMQGNHpwhT4beLfm1ZbrGeIbNAuM",
  authDomain: "crud-project-c7577.firebaseapp.com",
  projectId: "crud-project-c7577",
  storageBucket: "crud-project-c7577.appspot.com",
  messagingSenderId: "234576992599",
  appId: "1:234576992599:web:d1dc55e31a757fa5e60612",
};

// เริ่มต้น Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db, collection, addDoc };
