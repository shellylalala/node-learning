const express = require("express");
const app = express();

const mw = (req, res, next) => {
  console.log("This is a middleware function");
  next();
};

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.get("/user", mw, (req, res) => {
  res.send("Hello, user!");
});

app.listen(80, () => {
  console.log("Server is running at http://localhost:80");
});
