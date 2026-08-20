const path = require("path");
const fs = require("fs");

// ../ 向上抵消一层
const pathStr = path.join("/a", "/b/c", "../", "/d", "e");
console.log("🚀 ~ pathStr:", pathStr);

const pathStr2 = path.join(__dirname, "1.js");
console.log("🚀 ~ pathStr2:", pathStr2);

fs.readFile(pathStr2, "utf8", (err, dataStr) => {
  if (err) {
    return console.log("读取文件失败！" + err.message);
  }
  console.log("读取文件成功！" + dataStr);
});
