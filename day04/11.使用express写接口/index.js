const express = require("express");
const router = require("./apiRouter");
// 解决跨域问题的第三方中间件
// 这个是在服务端配置的，不需要客户端配置
const cors = require("cors");
const app = express();

app.use(express.urlencoded({ extended: false }));

// 必须在配置cors之前配置JSONP
// 什么是JSONP？
// 浏览器通过<script>标签向服务器发送请求，服务器返回一段JS代码，浏览器执行这段JS代码
app.get("/api/jsonp", (req, res) => {
  const { callback } = req.query;

  const data = {
    name: "shelly",
    age: 24,
  };

  const scriptStr = `${callback}(${JSON.stringify(data)})`;
  res.send(scriptStr);
});

app.use(cors());

app.use("/api", router);

app.listen(80, () => {
  console.log("Server is running at http://localhost");
});
