const fs = require("fs");

fs.readFile("./files/1.txt", "utf8", (err, data) => {
  if (err) {
    console.log("读取文件失败", err.message);
  } else {
    console.log("读取文件成功", data);
  }
});
