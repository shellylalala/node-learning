const express = require("express");

const app = express();

// 使用 express.static 中间件来托管静态文件
// 托管多个时，按照先后顺序，先找到哪个就显示哪个
// app.use(express.static("./files"));
// app.use(express.static("./public"));

// 挂载路径前缀
// 安装了nodemon插件，现在可以直接使用 nodemon 02.使用Express.static.js 来启动服务器了
// 代码发生了变化后会自动重启项目
// app.use(express.static("./public"));
app.use("/clock", express.static("./public"));

app.listen(80, () => {
  console.log("服务器启动成功，请访问：http://127.0.0.1");
});
