const fs = require("fs");

fs.writeFile("./files/2.txt", "这是写入文件", "utf8", (err) => {
  if (err) {
    return console.log("写入文件失败", err.message);
  }
  console.log("写入文件成功");
});
