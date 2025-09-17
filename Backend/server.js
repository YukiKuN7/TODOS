const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// Todo Schema & Model
const todoSchema = new mongoose.Schema({
  text: { type: String, required: true }
});
const Todo = mongoose.model("Todo", todoSchema);

// Routes

// Get all todos
app.get("/todos", async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});

// Add a todo
app.post("/todos", async (req, res) => {
  const newTodo = new Todo({ text: req.body.text });
  await newTodo.save();
  res.json(newTodo);
});

// Edit a todo
app.put("/todos/:id", async (req, res) => {
  const { id } = req.params;
  const { text } = req.body;
  await Todo.findByIdAndUpdate(id, { text });
  res.json({ message: "Todo updated" });
});

// Delete a todo
app.delete("/todos/:id", async (req, res) => {
  const { id } = req.params;
  await Todo.findByIdAndDelete(id);
  res.json({ message: "Todo deleted" });
});

// Start server
app.listen(5000, () => console.log("🚀 Backend running on port 5000"));
