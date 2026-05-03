const express = require("express");
const app = express();
app.use(express.json());

let tasks = [];

app.post("/task", (req, res) => {
  const task = {
    id: tasks.length + 1,
    userId: req.body.userId,
    title: req.body.title
  };
  tasks.push(task);
  res.json(task);
});

app.get("/tasks/:userId", (req, res) => {
  const userTasks = tasks.filter(t => t.userId == req.params.userId);
  res.json(userTasks);
});

app.listen(3001, () => console.log("Task Service running"));