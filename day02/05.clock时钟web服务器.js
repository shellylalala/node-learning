const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer();

server.on("request", (req, res) => {
  const url = req.url;
  // 输入路径太麻烦了，需要手动加clock，所以自己加工一下
  // const fpath = path.join(__dirname, url);

  let fpath = "";
  if (url === "/") {
    fpath = path.join(__dirname, "./clock/index.html");
  } else {
    fpath = path.join(__dirname, "./clock", url);
  }

  fs.readFile(fpath, (err, data) => {
    if (err) {
      res.statusCode = 404;
      res.setHeader("Content-Type", "text/plain;charset=utf-8");
      res.end("404 Not Found");
    }

    res.statusCode = 200;
    res.end(data);
  });
});

server.listen(80, () => {
  console.log("server running at http://127.0.0.1");
});
