const API_BASE = "/api/students";

const studentsTableBody = document.getElementById("studentsTableBody");
const addStudentForm = document.getElementById("addStudentForm");
const searchIdInput = document.getElementById("searchId");
const searchBtn = document.getElementById("searchBtn");
const searchResultDiv = document.getElementById("searchResult");

// Load all students on page load
window.addEventListener("DOMContentLoaded", loadStudents);

function loadStudents() {
  fetch(API_BASE)
    .then((res) => res.json())
    .then((students) => {
      renderStudentsTable(students);
    })
    .catch((err) => console.error("Error loading students:", err));
}

function renderStudentsTable(students) {
  studentsTableBody.innerHTML = "";
  students.forEach((student) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td>${student.marks}</td>
      <td class="actions">
        <button onclick="editStudent(${student.id})">Edit</button>
        <button onclick="deleteStudent(${student.id})">Delete</button>
      </td>
    `;
    studentsTableBody.appendChild(tr);
  });
}

// Add new student
addStudentForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const marks = document.getElementById("marks").value;

  if (!name || marks === "") return alert("Please fill all fields");

  fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, marks })
  })
    .then((res) => res.json())
    .then((student) => {
      alert("Student added with ID " + student.id);
      addStudentForm.reset();
      loadStudents();
    })
    .catch((err) => console.error("Error adding student:", err));
});

// Search by ID
searchBtn.addEventListener("click", () => {
  const id = searchIdInput.value;
  if (!id) return alert("Enter an ID");

  fetch(`${API_BASE}/${id}`)
    .then((res) => {
      if (!res.ok) throw new Error("Student not found");
      return res.json();
    })
    .then((student) => {
      searchResultDiv.innerHTML = `
        <p><strong>ID:</strong> ${student.id}</p>
        <p><strong>Name:</strong> ${student.name}</p>
        <p><strong>Marks:</strong> ${student.marks}</p>
      `;
    })
    .catch(() => {
      searchResultDiv.innerHTML = `<p style="color:red;">Student not found</p>`;
    });
});

// Edit student (simple prompt)
function editStudent(id) {
  const newName = prompt("Enter new name (leave empty to keep same):");
  const newMarks = prompt("Enter new marks (leave empty to keep same):");

  const body = {};
  if (newName) body.name = newName;
  if (newMarks) body.marks = newMarks;

  if (Object.keys(body).length === 0) {
    return; // nothing to update
  }

  fetch(`${API_BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  })
    .then((res) => res.json())
    .then(() => {
      alert("Student updated");
      loadStudents();
    })
    .catch((err) => console.error("Error updating student:", err));
}

// Delete student
function deleteStudent(id) {
  if (!confirm("Are you sure you want to delete this student?")) return;

  fetch(`${API_BASE}/${id}`, { method: "DELETE" })
    .then((res) => res.json())
    .then(() => {
      alert("Student deleted");
      loadStudents();
    })
    .catch((err) => console.error("Error deleting student:", err));
}
