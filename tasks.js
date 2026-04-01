const express = require('express');
const router = express.Router();

const taskService = require('../services/taskService');

// Get all tasks
router.get('/tasks', (req, res) => {
    const tasks = taskService.getAllTasks();
    res.json(tasks);
});

// Create task
router.post('/tasks', (req, res) => {
    const task = taskService.createTask(req.body);
    res.status(201).json(task);
});

// ✅ Get task by ID (FIXED BUG)
router.get('/tasks/:id', (req, res) => {
    const id = req.params.id;

    const task = taskService.getTaskById(id);

    if (!task) {
        return res.status(404).json({ error: "Task not found" });
    }

    res.json(task);
});

// Delete task
router.delete('/tasks/:id', (req, res) => {
    const deleted = taskService.deleteTask(req.params.id);

    if (!deleted) {
        return res.status(404).json({ error: "Task not found" });
    }

    res.json({ message: "Task deleted" });
});

// Complete task
router.patch('/tasks/:id/complete', (req, res) => {
    const task = taskService.completeTask(req.params.id);

    if (!task) {
        return res.status(404).json({ error: "Task not found" });
    }

    res.json(task);
});

module.exports = router;
router.patch('/tasks/:id/assign', (req, res) => {
    const { assignee } = req.body;

    const result = taskService.assignTask(req.params.id, assignee);

    if (result === null) {
        return res.status(404).json({ error: "Task not found" });
    }

    if (result === "EMPTY") {
        return res.status(400).json({ error: "Assignee required" });
    }

    res.json(result);
});