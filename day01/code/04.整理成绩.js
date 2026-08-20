const fs = require("fs");

// 1. 读取成绩
fs.readFile("./files/成绩.txt", "utf8", (err, data) => {
  if (err) {
    return console.log("读取文件失败", err.message);
  }
  console.log("读取文件成功", data);

  // 2. 拆解为数组
  const scores = data.split(" ");

  const scoresNew = [];

  // 3. 格式替换
  scores.forEach((score) => scoresNew.push(score.replace("-", "：")));
  const scoresStr = scoresNew.join("\r\n");

  // 4. 写入文件
  fs.writeFile("./files/成绩-整理.txt", scoresStr, "utf8", (err) => {
    if (err) {
      return console.log("写入文件失败", err.message);
    }
    console.log("写入文件成功");
  });
});
