const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.post("/", (req, res) => {
  res.send("Hello, post!");
});

app.listen(80, () => {
  console.log("Server is running at http://localhost:80");
});
