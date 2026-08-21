const express = require("express");
const app = express();

// 解析表单中的json格式的数据
app.use(express.json());
// 解析表单中的url-encoded格式的数据
// extended: false 表示使用querystring库来解析数据
// extended: true 表示使用qs库来解析数据
app.use(express.urlencoded({ extended: false }));

app.post("/user", (req, res) => {
  // 默认情况下不配置解析表单数据的中间件，则打印出undefined
  console.log(req.body);

  res.send("POST request to the /user endpoint");
});

app.post("/book", (req, res) => {
  console.log(req.body);
  res.send("POST request to the /book endpoint");
});

app.listen(80, () => {
  console.log("Server is running at http://localhost:80");
});
