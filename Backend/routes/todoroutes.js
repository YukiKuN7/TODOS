// routes/todoRoutes.js
const express = require("express");
const router = express.Router();
let todos = require("../Config/db");
const Todo = require("../models/todoModel");

// ✅ GET all todos
router.get("/", (req, res) => {
  res.json(todos);
});

// ✅ ADD new todo
router.post("/", (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: "Title is required" });

  const newTodo = new Todo(title);
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// ✅ UPDATE todo
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;

  let todo = todos.find((t) => t.id === id);
  if (!todo) return res.status(404).json({ error: "Todo not found" });

  if (title !== undefined) todo.title = title;
  if (completed !== undefined) todo.completed = completed;

  res.json(todo);
});

// ✅ DELETE todo
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  todos = todos.filter((t) => t.id !== id);
  res.json({ message: "Todo deleted" });
});

module.exports = router;
