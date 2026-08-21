const express = require("express");
const app = express();

const mw = (req, res, next) => {
  console.log("这是最简单的中间件函数");
  const time = Date.now();
  // 挂载自定义属性
  req.startTime = time;
  next();
};

app.use(mw);

app.get("/", (req, res) => {
  console.log("调用了 / 这个路由", req.startTime);
  res.send("Home page." + req.startTime);
});

app.post("/user", (req, res) => {
  console.log("调用了 /user 这个路由", req.startTime);
  res.send("User page." + req.startTime);
});

app.listen(80, () => {
  console.log("Server is running at http://localhost:80");
});
