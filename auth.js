import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { app } from "./firebase.js";

const auth = getAuth(app);

// Email signup
export const signup = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

// Email login
export const login = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

// Google login
export const googleLogin = () => {
  const provider = new GoogleAuthProvider();
  return signInWithPopup(auth, provider);
};

// Logout
export const logout = () => {
  return signOut(auth);
};