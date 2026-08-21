const express = require("express");
const app = express();

// 错误级别中间件，避免报错崩溃
const mw = (err, req, res, next) => {
  console.log("Error middleware executed");
  res.status(500).send("Something went wrong: " + err.message);
};

app.get("/", (req, res) => {
  throw new Error("This is a test error");
  res.send("Hello, World!");
});

// 错误中间件必须放在所有路由最后
app.use(mw);

app.listen(80, () => {
  console.log("Server is running at http://localhost:80");
});
