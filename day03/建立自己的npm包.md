# 建立自己的 npm 包

## 准备工作

1. 新建一个文件夹，文件夹名称建议使用英文，例如 `my-tools`。
2. 在文件夹中初始化 npm 项目：

```bash
npm init -y
```

3. 准备以下三个文件：

```text
my-tools/
├── index.js
├── package.json
└── README.md
```

- `index.js`：包的入口文件，编写并导出功能。
- `package.json`：包的配置信息。
- `README.md`：说明包的作用和使用方式。

## 编写入口文件

在 `index.js` 中编写需要对外提供的功能，并通过 `module.exports` 导出。

```js
function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

module.exports = {
  formatDate,
};
```

其他项目安装该包后，可以使用下面的方式导入：

```js
const { formatDate } = require("my-tools");
```

## package.json 配置

`package.json` 用于描述包的基本信息。以下是一个示例：

```json
{
  "name": "my-tools",
  "version": "1.0.0",
  "main": "index.js",
  "description": "常用工具函数",
  "keywords": ["tools", "date"],
  "license": "ISC"
}
```

常用字段说明：

- `name`：包名。发布到 npm 后，用户通过该名称安装和导入包。名称应当唯一。
- `version`：包的版本号。每次重新发布时需要更新版本号。
- `main`：包的入口文件路径，这里是 `index.js`。
- `description`：包的简短介绍。
- `keywords`：关键字数组，方便其他人搜索该包。
- `license`：开源许可证类型。

## 编写 README.md

`README.md` 用于告诉使用者这个包有什么功能，以及如何安装和使用。示例：

````md
# my-tools

常用工具函数。

## 安装

```bash
npm install my-tools
```
````

## 使用

```js
const { formatDate } = require("my-tools");

console.log(formatDate(new Date()));
```

## 本地测试

发布前，可以在包目录外新建一个测试项目，并通过 `npm link` 测试本地包。

1. 在包目录中执行：

```bash
npm link
```

2. 进入测试项目目录，执行：

```bash
npm link my-tools
```

3. 在测试项目中导入并调用包提供的功能：

```js
const { formatDate } = require("my-tools");

console.log(formatDate(new Date()));
```

## 发布到 npm

1. 注册 npm 账号。
2. 在命令行中登录 npm：

```bash
npm login
```

3. 确认 `package.json` 中的包名未被占用，并检查包内容。
4. 在包目录中执行发布命令：

```bash
npm publish
```

发布成功后，其他用户就可以使用包名安装：

```bash
npm install my-tools
```

## 更新已发布的包

修改代码后，需要先更新版本号，才能再次发布。

```bash
npm version patch
npm publish
```

`patch` 用于发布补丁版本，例如从 `1.0.0` 更新为 `1.0.1`。

## 删除包

```bash
npm unpublish
```

只能删除72h内的包，且24h不能重复发布

不要往npm发无意义的包
