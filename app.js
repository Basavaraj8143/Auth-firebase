import { auth, db } from "./firebase.js";

import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  collection,
  addDoc,
  getDocs,
  query,
  where
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// ---------------- AUTH ----------------

// signup
document.getElementById("signup").onclick = async () => {
  const email = document.getElementById("emailInput").value;
  const password = document.getElementById("passwordInput").value;

  await createUserWithEmailAndPassword(auth, email, password);
  alert("Signup success");
};

// login
document.getElementById("login").onclick = async () => {
  const email = document.getElementById("emailInput").value;
  const password = document.getElementById("passwordInput").value;

  await signInWithEmailAndPassword(auth, email, password);
  alert("Login success");
};

// google login
document.getElementById("google").onclick = async () => {
  const provider = new GoogleAuthProvider();
  await signInWithPopup(auth, provider);
  alert("Google login success");
};

// logout
document.getElementById("logout").onclick = async () => {
  await signOut(auth);
  alert("Logged out");
};

// ---------------- USER STATE ----------------

let currentUser = null;

onAuthStateChanged(auth, (user) => {
  if (user) {
    currentUser = user;
    loadNotes();
  } else {
    currentUser = null;
    document.getElementById("notesList").innerHTML = "";
  }
});

// ---------------- DB ----------------

// add note
document.getElementById("addNote").onclick = async () => {
  const text = document.getElementById("noteInput").value;

  if (!currentUser) {
    alert("Login first");
    return;
  }

  await addDoc(collection(db, "notes"), {
    text: text,
    userId: currentUser.uid
  });

  document.getElementById("noteInput").value = "";
  loadNotes();
};

// load notes
const loadNotes = async () => {
  if (!currentUser) return;

  const list = document.getElementById("notesList");
  list.innerHTML = "";

  const q = query(
    collection(db, "notes"),
    where("userId", "==", currentUser.uid)
  );

  const snapshot = await getDocs(q);

  snapshot.forEach(doc => {
    const li = document.createElement("li");
    li.innerText = doc.data().text;
    list.appendChild(li);
  });
};