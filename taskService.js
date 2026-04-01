const { v4: uuidv4 } = require('uuid');

let tasks = [];

// Get all tasks
function getAllTasks() {
    return tasks;
}

// Create task
function createTask(data) {
    const newTask = {
        id: uuidv4(),
        title: data.title || "",
        description: data.description || "",
        status: "todo",
        priority: data.priority || "medium",
        dueDate: null,
        completedAt: null,
        createdAt: new Date()
    };

    tasks.push(newTask);
    return newTask;
}

// Get task by ID ✅ (NEW)
function getTaskById(id) {
    return tasks.find(t => t.id === id);
}

// Delete task
function deleteTask(id) {
    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) return null;

    const deleted = tasks.splice(index, 1);
    return deleted[0];
}

// Mark complete
function completeTask(id) {
    const task = tasks.find(t => t.id === id);

    if (!task) return null;

    task.status = "completed";
    task.completedAt = new Date();

    return task;
}

module.exports = {
    getAllTasks,
    createTask,
    deleteTask,
    completeTask,
    getTaskById // ✅ export added
};
function assignTask(id, assignee) {
    const task = tasks.find(t => t.id === id);

    if (!task) return null;

    if (!assignee) return "EMPTY";

    task.assignee = assignee;
    return task;
}