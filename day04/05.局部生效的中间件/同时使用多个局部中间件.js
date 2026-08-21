const express = require("express");
const app = express();

const mw = (req, res, next) => {
  console.log("中间件1");
  next();
};

const mw2 = (req, res, next) => {
  console.log("中间件2");
  next();
};

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

// 或者写成[mw, mw2]，效果一样
app.get("/user", mw, mw2, (req, res) => {
  res.send("Hello, user!");
});

app.listen(80, () => {
  console.log("Server is running at http://localhost:80");
});
