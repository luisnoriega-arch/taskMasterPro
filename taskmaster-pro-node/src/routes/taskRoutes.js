const express = require("express");
const router = express.Router();
const taskService = require("../services/taskService");

router.get("/", async (req, res) => {
  const { status } = req.query;
  const tasks = await taskService.getTasks(status);
  res.json(tasks);
});

router.get("/:id", async (req, res) => {
  const task = await taskService.getTask(req.params.id);
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});

router.post("/", async (req, res) => {
  const task = await taskService.createTask(req.body);
  res.status(201).json(task);
});

router.put("/:id", async (req, res) => {
  const task = await taskService.updateTask(req.params.id, req.body);
  res.json(task);
});

router.delete("/:id", async (req, res) => {
  await taskService.deleteTask(req.params.id);
  res.json({ message: "Task deleted" });
});

module.exports = router;
