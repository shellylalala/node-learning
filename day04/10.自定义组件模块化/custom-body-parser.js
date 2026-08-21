const querystring = require("querystring");

const bodyparser = (req, res, next) => {
  // 存储请求体数据
  let reqStr = "";

  // 监听req的data事件
  req.on("data", (chunk) => {
    reqStr += chunk;
  });

  // 监听req的end事件
  req.on("end", () => {
    req.body = querystring.parse(reqStr);
    next();
  });
};

module.exports = bodyparser;
