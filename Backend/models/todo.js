// models/todoModel.js
const { v4: uuidv4 } = require("uuid");

class Todo {
  constructor(title) {
    this.id = uuidv4();
    this.title = title;
    this.completed = false;
  }
}

module.exports = Todo;
