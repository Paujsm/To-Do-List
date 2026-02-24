import express from "express";
import cors from "cors";
import sqlite3 from "sqlite3";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware to parse incoming JSON requests and enable CORS for frontend communication.
app.use(cors());
app.use(express.json());

// Database
const db = new sqlite3.Database("./database.db", (err) => {
  if (err) console.error("Error while opening database:", err.message);
  console.log("Successfully conected with SQLite database.");
});

// SQL table creation
db.run(`CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    task TEXT NOT NULL,
    completed INTEGER DEFAULT 0
)`);

// ENDPOINTS
// 1. GET: Show every task in the table
app.get("/api/todos", (req, res) => {
  db.all("SELECT * FROM todos", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// 2. POST: add a new task to the table
app.post("/api/todos", (req, res) => {
  console.log("POST request received", req.body);
  const { task } = req.body;
  db.run("INSERT INTO todos (task) VALUES (?)", [task], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, task });
  });
});

// 3. PUT: upload to toggle task as complete or not complete
app.put("/api/todos/:id", (req, res) => {
  const { completed } = req.body;
  const { id } = req.params;
  db.run(
    "UPDATE todos SET completed = ? WHERE id = ?",
    [completed, id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ message: "Task status update" });
    },
  );
});

// 4. DELETE: Delete a task from table
app.delete("/api/todos/:id", (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM todos WHERE id = ?", [id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Task deleted", changes: this.changes });
  });
});

app.listen(PORT, () => {
  console.log(`Listening on port: ${PORT}`);
});
