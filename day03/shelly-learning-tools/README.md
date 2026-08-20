## 安装

```
npm shelly-learning-tools
```

## 导入

```js
const shelly = require("shelly-learning-tools");
```

## 格式化时间

```js
// 调用 dateFormat 对时间格式化
const dtStr = shelly.dateFormat(new Date());
// 输出结果：2026-08-20 17:21:56
console.log(dtStr);
```

## 转义html与还原html

```js
// 定义html字符串
const htmlStr = `<h1 title="abc">Hello Shelly&</h1>`;

// 调用转义html
const escapedStr = shelly.htmlEscape(htmlStr);
// 输出结果：&lt;h1 title=&quot;abc&quot;&gt;Hello Shelly&amp;&lt;/h1&gt;
console.log(escapedStr);

// 调用还原html
const unescapedStr = shelly.htmlUnEscape(escapedStr);
// 输出结果：<h1 title="abc">Hello Shelly&</h1>
console.log(unescapedStr);
```

## 开源协议

ISC
