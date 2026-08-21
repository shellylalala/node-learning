const express = require("express");
const app = express();

// 1. 导入路由模块
const router = require("./router");
// 2. 注册路由模块
app.use(router);

// 3. 为路由模块统一添加前缀 /api
// app.use("/api", router);

/**
 * app.use()作用：注册全局中间键
 */

app.listen(80, () => {
  console.log("Server is running at http://localhost:80");
});
