const fs = require("fs");

// 相对路径，node会根据当前文件补全
// fs.readFile("./files/1.txt", "utf8", (err, data) => {
//   if (err) {
//     return console.log("读取文件失败", err.message);
//   }
//   console.log("读取文件成功", data);
// });

// 绝对路径，移植性差，不利于维护
// fs.readFile(
//   "C:\\code\\personal\\node-learning\\day01\\code\\files\\1.txt",
//   "utf8",
//   (err, data) => {
//     if (err) {
//       return console.log("读取文件失败", err.message);
//     }
//     console.log("读取文件成功", data);
//   },
// );

// 路径动态拼接
// __dirname 表示当前文件所处的目录
console.log("🚀 ~ __dirname:", __dirname);
fs.readFile(__dirname + "/files/1.txt", "utf8", (err, data) => {
  if (err) {
    return console.log("读取文件失败", err.message);
  }
  console.log("读取文件成功", data);
});
