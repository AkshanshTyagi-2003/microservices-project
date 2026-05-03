const express = require("express");
const app = express();
app.use(express.json());

let users = [];

app.post("/user", (req, res) => {
  const user = { id: users.length + 1, name: req.body.name };
  users.push(user);
  res.json(user);
});

app.get("/user/:id", (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  res.json(user);
});

app.listen(3000, () => console.log("User Service running"));