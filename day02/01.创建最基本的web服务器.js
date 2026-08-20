// 1. 导入http模块
const http = require("http");
// 2. 创建web实例
const server = http.createServer();
// 3. 为服务器绑定request事件, 监听客户端的请求
server.on("request", (req, res) => {
  console.log("收到客户端的请求");
});
// 4. 启动服务器, 让服务器监听指定的端口号
server.listen(8080, () => {
  console.log("服务器启动成功");
});
