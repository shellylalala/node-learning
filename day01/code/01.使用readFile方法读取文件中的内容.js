// 1. 导入fs模块来操作文件
const fs = require("fs");
// 2. 使用readFile方法读取文件内容
//    参数一：读取文件的存放路径
//    参数二：读取文件时采用的编码格式，默认utf8
//    参数三：回调函数，拿到读取结果
//       参数一：错误对象
//       参数二：读取到的文件内容
fs.readFile("./files/1.txt", "utf8", (err, data) => {
  // 读取失败
  // 读取成功则返回null, 读取失败返回错误对象
  console.log(err);
  console.log("----------------");
  // 读取成功
  // 读取成功为文件内容, 读取失败为undefined
  console.log(data);
});
