const express = require("express");
const app = express();

/** 中间件，对请求预处理
 *    中间件的形参中，必须包含next
 *    next()的作用：将请求转交给下一个中间件或路由
 *    如果中间件没有调用next()，请求就会被挂起
 *    中间件的执行顺序：按照注册顺序执行
 */
const mw = (req, res, next) => {
  console.log("这是最简单的中间件函数");
  // 把流转关系，交给下一个中间件或路由
  next();
};

// 定义全局生效的中间件
app.use(mw);

/**
 * 中间件的作用
 * 多个中间件共享同一份req和res
 * 这样可以在上游中统一增加自定义的属性或者方法供下游使用
 */

// 简化形式，加路由表示指定路由下的中间件
// 可以连续定义多个，会依次
app.use("/user", (req, res, next) => {
  console.log("这是最简单的中间件函数2");
  next();
});

app.get("/", (req, res) => {
  console.log("调用了 / 这个路由");
  res.send("Home page.");
});

app.post("/user", (req, res) => {
  console.log("调用了 /user 这个路由");
  res.send("User page.");
});

app.listen(80, () => {
  console.log("Server is running at http://localhost:80");
});
