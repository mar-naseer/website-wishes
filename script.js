async function submitMessage() {
  const name = document.getElementById("nameInput").value.trim();
  const message = document.getElementById("messageInput").value.trim();

  if (!name || !message) {
    alert("Please enter both name and message.");
    return;
  }

  const { db, firestoreFns } = window;
  const { collection, addDoc } = firestoreFns;

  try {
    await addDoc(collection(db, "retirementMessages"), {
      name,
      message,
      timestamp: new Date()
    });
    alert("Message submitted successfully!");
    document.getElementById("nameInput").value = "";
    document.getElementById("messageInput").value = "";
    loadMessages();
  } catch (error) {
    console.error("Error adding message: ", error);
  }
}

async function loadMessages() {
  const { db, firestoreFns } = window;
  const { collection, getDocs, deleteDoc, doc } = firestoreFns;

  const container = document.getElementById("messagesContainer");
  container.innerHTML = "";

  const querySnapshot = await getDocs(collection(db, "retirementMessages"));
  querySnapshot.forEach((docSnap) => {
    const data = docSnap.data();
    const div = document.createElement("div");
    div.className = "message-card";

    const nameEl = document.createElement("div");
    nameEl.className = "name";
    nameEl.textContent = data.name;

    const msgEl = document.createElement("div");
    msgEl.className = "text";
    msgEl.textContent = data.message;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = async () => {
      const password = prompt("Enter admin password to delete:");
      if (password === "marn2003") {
        await deleteDoc(doc(db, "retirementMessages", docSnap.id));
        loadMessages();
      } else {
        alert("Incorrect password.");
      }
    };

    div.appendChild(nameEl);
    div.appendChild(msgEl);
    div.appendChild(deleteBtn);
    container.appendChild(div);
  });
}

window.onload = loadMessages;
