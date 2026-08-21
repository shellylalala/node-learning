const express = require("express");
const router = express.Router();

router.get("/get", (req, res) => {
  const { query } = req;

  res.send({
    status: 0,
    msg: "GET请求成功",
    data: query,
  });
});

router.post("/add", (req, res) => {
  const { body } = req;
  console.log("🚀 ~ body:", body);

  res.send({
    status: 0,
    msg: "POST请求成功",
    data: body,
  });
});
// 预检请求，会发两次，预检成功后才会发真正的请求
router.delete("/delete", (req, res) => {
  res.send({
    status: 0,
    msg: "DELETE请求成功",
  });
});

module.exports = router;
