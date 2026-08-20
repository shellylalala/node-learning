// 可以不指定index，会查package中的main字段
const shelly = require("./shelly-learning-tools");

// const dtStr = shelly.dateFormat(new Date());
// console.log(dtStr);

const htmlStr = `<h1 title="abc">Hello Shelly&</h1>`;
const escapedStr = shelly.htmlEscape(htmlStr);
console.log(escapedStr);

const unescapedStr = shelly.htmlUnEscape(escapedStr);
console.log(unescapedStr);
