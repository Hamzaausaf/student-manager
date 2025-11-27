const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json()); // to parse JSON body
app.use(express.static(path.join(__dirname, "public"))); // serve frontend

// In-memory student data
let students = [
  { id: 1, name: "Amit", marks: 85 },
  { id: 2, name: "Rahul", marks: 92 }
];

// GET /api/students → Return all students
app.get("/api/students", (req, res) => {
  res.json(students);
});

// POST /api/students → Add a new student
app.post("/api/students", (req, res) => {
  const { name, marks } = req.body;

  if (!name || marks == null) {
    return res.status(400).json({ message: "Name and marks are required" });
  }

  const newStudent = {
    id: students.length ? students[students.length - 1].id + 1 : 1,
    name,
    marks: Number(marks)
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

// GET /api/students/:id → Return student by ID
app.get("/api/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.json(student);
});

// PUT /api/students/:id → Update student by ID
app.put("/api/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, marks } = req.body;

  const student = students.find((s) => s.id === id);
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  if (name !== undefined) student.name = name;
  if (marks !== undefined) student.marks = Number(marks);

  res.json(student);
});

// DELETE /api/students/:id → Delete student by ID
app.delete("/api/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex((s) => s.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  const deleted = students.splice(index, 1);
  res.json({ message: "Student deleted", student: deleted[0] });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
