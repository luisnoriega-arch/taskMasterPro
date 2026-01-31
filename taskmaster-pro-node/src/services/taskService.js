const Task = require("../models/task");

const taskService = {
  getTasks: (status) => Task.getAll(status),
  getTask: (id) => Task.getById(id),
  createTask: (task) => Task.create(task),
  updateTask: (id, task) => Task.update(id, task),
  deleteTask: (id) => Task.delete(id)
};

module.exports = taskService;
