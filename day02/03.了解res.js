const http = require("http");
const server = http.createServer();

server.on("request", (req, res) => {
  // res是响应对象，包含与客户端相关的属性和方法
  // 调用res.end()方法，向客户端响应一些内容
  // res.end("Hello World");

  // 处理中文乱码问题
  const str = `你请求的 URL 是 ${req.url}, 请求方法是 ${req.method}`;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.end(str);
});

server.listen(80, () => {
  console.log("server running at http://127.0.0.1");
});
