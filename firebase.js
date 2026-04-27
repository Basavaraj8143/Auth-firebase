import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCJDt8MtKBpQJ8IughJwyguYxZ8QBgiLe0",
  authDomain: "authtest-fc4b0.firebaseapp.com",
  projectId: "authtest-fc4b0",
  storageBucket: "authtest-fc4b0.firebasestorage.app",
  messagingSenderId: "666504940535",
  appId: "1:666504940535:web:f2a981a97fd57da8cb7cf2"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);