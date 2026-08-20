// 在外界使用require导入自定义模块的时候，得到的成员
// 是module.exports指定的对象
const m = require("./m");

console.log(m);
