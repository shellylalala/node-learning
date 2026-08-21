const express = require("express");
// 1. 导入路由
const router = express.Router();

// 2. 挂载方法
router.get("/user/list", (req, res) => {
  res.send("User list");
});

router.post("/user/add", (req, res) => {
  res.send("User added");
});

// 3. 导出路由对象
module.exports = router;
