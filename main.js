// Firebase setup (replace with your actual credentials)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCqbIVfOSP-lM-tij-TcBFUscquj2tOTsM",
  authDomain: "retirement-wishes.firebaseapp.com",
  projectId: "retirement-wishes",
  storageBucket: "retirement-wishes.firebasestorage.app",
  messagingSenderId: "393019792934",
  appId: "1:393019792934:web:ab750cb6ac3d4d743350e7",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const messagesRef = collection(db, "retirement_messages");

// Admin password
const ADMIN_PASSWORD = "admin2003"; // password

const form = document.getElementById("message-form");
const nameInput = document.getElementById("name");
const msgInput = document.getElementById("message");
const messagesContainer = document.getElementById("messages");

// Submit message
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = nameInput.value.trim();
  const message = msgInput.value.trim();

  if (name && message) {
    await addDoc(messagesRef, {
      name,
      message,
      timestamp: serverTimestamp(),
    });
    form.reset();
  }
});

// Render messages
onSnapshot(messagesRef, (snapshot) => {
  messagesContainer.innerHTML = ""; // Clear before re-render
  snapshot.forEach((doc) => {
    renderMessage(doc);
  });
});

function renderMessage(doc) {
  const data = doc.data();
  const div = document.createElement("div");
  div.className = "message-box";

  div.innerHTML = `
    <p class="message-text">"${data.message}"</p>
    <p class="message-sender">— ${data.name}</p>
    <button class="delete-btn">Delete</button>
  `;

  const deleteBtn = div.querySelector(".delete-btn");
  deleteBtn.addEventListener("click", () => {
    const entered = prompt("Enter admin password to delete:");
    if (entered === ADMIN_PASSWORD) {
      deleteDoc(doc.ref);
    } else {
      alert("Incorrect password. Not authorized.");
    }
  });

  messagesContainer.appendChild(div);
}

// Remove curtain after animation
setTimeout(() => {
  const curtain = document.getElementById("curtain");
  if (curtain) {
    curtain.style.display = "none";
  }
}, 3000); // Matches the curtainFade duration

