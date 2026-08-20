const { resolve } = require("dns");
const fs = require("fs");
const path = require("path");

// 1 定义正则表达式，分别匹配style和script标签
const regStyle = /<style>([\s\S]*?)<\/style>/;
const regScript = /<script>([\s\S]*?)<\/script>/;

// 2 读取文件
fs.readFile(
  path.join(__dirname, "09.倒计时/index.html"),
  "utf8",
  (err, data) => {
    if (err) {
      return console.log("读取文件失败" + err.message);
    }

    resolveCSS(data);
    resolveJS(data);
    resolveHTML(data);
  },
);

// 处理css
const resolveCSS = (htmlStr) => {
  const r1 = regStyle.exec(htmlStr);
  // console.log("🚀 ~ resolveCSS ~ r1:", r1);

  const styleContent = r1[0].replace("<style>", "").replace("</style>", "");
  // console.log("🚀 ~ resolveCSS ~ styleContent:", styleContent);

  fs.writeFile(path.join(__dirname, "clock/index.css"), styleContent, (err) => {
    if (err) {
      return console.log("写入css文件失败" + err.message);
    }
    console.log("写入css文件成功");
  });
};

// 处理js
const resolveJS = (htmlStr) => {
  const r2 = regScript.exec(htmlStr);

  const scriptContent = r2[0].replace("<script>", "").replace("</script>", "");
  fs.writeFile(path.join(__dirname, "clock/index.js"), scriptContent, (err) => {
    if (err) {
      return console.log("写入js文件失败" + err.message);
    }
    console.log("写入js文件成功");
  });
};

// 处理html
const resolveHTML = (htmlStr) => {
  const newHTML = htmlStr
    .replace(regStyle, '<link rel="stylesheet" href="./index.css" />')
    .replace(regScript, '<script src="./index.js" />');
  fs.writeFile(path.join(__dirname, "clock/index.html"), newHTML, (err) => {
    if (err) {
      return console.log("写入html文件失败" + err.message);
    }
    console.log("写入html文件成功");
  });
};

// 注意需要先新建好文件夹
// 重复写入同一个文件，新的会覆盖旧的
