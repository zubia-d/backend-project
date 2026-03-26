const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const path = require("path"); 

const app = express();

app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Dahrizubia222@", // your mysql password
  database: "todo_app", // your mysql database name
});

db.connect((err) => {
  if (err) {
    console.log("DB Connection Failed:", err);
  } else {
    console.log("Connected to MySQL");
  }
});

// ================= ROUTES =================


// Get All Tasks
app.get("/tasks", (req, res) => {
  db.query("SELECT * FROM tasks", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// Add Task
app.post("/tasks", (req, res) => {
  const { title } = req.body;
  db.query("INSERT INTO tasks (title) VALUES (?)", [title], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Task Added" });
  });
});

// Delete Task
app.delete("/tasks/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM tasks WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Task Deleted" });
  });
});

app.use(express.static(path.join(__dirname, "../frontend/dist")));

app.get("/./*", (req, res) =>  {
  res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
});

app.listen(5001, () => {
  console.log("Server running");
});