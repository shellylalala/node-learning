const express = require("express");
const querystring = require("querystring");

const app = express();

app.use((req, res, next) => {
  // 存储请求体数据
  let reqStr = "";

  // 监听req的data事件
  req.on("data", (chunk) => {
    reqStr += chunk;
  });

  // 监听req的end事件
  req.on("end", () => {
    req.body = querystring.parse(reqStr);
    next();
  });
});

app.post("/login", (req, res) => {
  console.log(req.body);
  res.send(req.body);
});

app.listen(80, () => {
  console.log("Server is running at http://localhost");
});

/**
 * 1. 定义中间件
 * 2. 监听req的data事件
 * 3. 监听req的end事件
 * 4. 使用querystring模块将数据解析为对象
 * 5. 解析结果挂载到req.body上
 * 6. 自定义中间件封装为模块
 */
