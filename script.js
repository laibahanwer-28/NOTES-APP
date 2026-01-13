
const addNoteBtn = document.getElementById("addNoteBtn");
const notesContainer = document.getElementById("notesContainer");

function loadNotes() {
  const notes = JSON.parse(localStorage.getItem("notesApp")) || [];
  notesContainer.innerHTML = "";
  notes.forEach((noteText, index) => createNote(noteText, index));
}

function createNote(text = "", index = null) {
  const note = document.createElement("div");
  note.classList.add("note");

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.placeholder = "Write your note here...";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");

  textarea.addEventListener("input", saveNotes);

  deleteBtn.addEventListener("click", () => {
    note.remove();
    saveNotes();
  });

  note.appendChild(deleteBtn);
  note.appendChild(textarea);
  notesContainer.appendChild(note);
}

function saveNotes() {
  const notes = [];
  const textareas = document.querySelectorAll(".note textarea");
  textareas.forEach(note => notes.push(note.value));
  localStorage.setItem("notesApp", JSON.stringify(notes));
}

addNoteBtn.addEventListener("click", () => {
  createNote();
  saveNotes();
});

loadNotes();
