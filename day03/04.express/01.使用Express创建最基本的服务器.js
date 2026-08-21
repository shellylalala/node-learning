const express = require("express");

const app = express();

// 监听get请求
app.get("/user", (req, res) => {
  res.send({ name: "zs", age: 20, gender: "男" });
});

// 监听post请求
app.post("/user", (req, res) => {
  res.send("请求成功");
});

// get传参
// http://127.0.0.1/?name=zs&age=20&gender=男
app.get("/", (req, res) => {
  console.log(req.query);
  res.send(req.query);
});

// 获取URL中的动态参数
// http://127.0.0.1/user/111/222
app.get("/user/:id/:name", (req, res) => {
  console.log(req.params);
  res.send(req.params);
});

app.listen(80, () => {
  console.log("Express server running at http://127.0.0.1");
});
