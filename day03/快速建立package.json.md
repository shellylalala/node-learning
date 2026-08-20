# 快速建立 package.json

```bash
npm init -y
```

注意：

1. 路径必须使用纯英文。
2. 初始化只需要进行一次，建议在创建项目时完成。

## 依赖管理

`dependencies`：记录已安装的包。

### 安装全部依赖

```bash
npm i
```

### 卸载包

```bash
npm uninstall
```

### 安装开发依赖

如果包只在开发过程中使用，建议将其安装到 `devDependencies`：

```bash
npm i ** -D
# 或
npm i ** --save-dev
```

## 包下载太慢怎么办

### 1. 更换镜像源

查看当前的下包镜像源：

```bash
npm config get registry
```

将下包镜像源切换为淘宝镜像源：

```bash
npm config set registry=https://registry.npm.taobao.org/
```

检查镜像源是否切换成功：

```bash
npm config get registry
```

### 2. 使用 nrm

`nrm` 可以快速查看和切换下包镜像源。

先全局安装：

```bash
npm i nrm -g
```

常用命令：

```bash
nrm ls
nrm use *
```

- `nrm ls`：查看所有源。
- `nrm use *`：切换源。

## 包的分类

### 项目包

- 开发依赖包：使用 `-D` 安装，记录到 `devDependencies`。
- 核心依赖包：记录到 `dependencies`。

### 全局包

- 使用 `-g` 安装。
- 默认安装目录：`C:\Users\用户名\AppData\Roaming\npm\node_modules`。
- 只有工具性质的包，才有全局安装的必要。
- 可以参考**官方说明**判断是否需要全局下载。

### 使用 i5ting_toc 转换 Markdown

`i5ting_toc` 可以快速将 Markdown 转换为 HTML。

### 安装 i5ting_toc

将 `i5ting_toc` 安装为全局包：

```bash
npm install -g i5ting_toc
```

### 转换 Markdown 文件

调用 `i5ting_toc`，实现 Markdown 转 HTML：

```bash
i5ting_toc -f 要转换的 md 文件路径 -o
```

## 规范的包结构

1. 包必须以**单独的目录**而存在
2. 包的顶级目录下要必须包含 **package.json** 这个包管理配置文件
3. package.json 中必须包含 name，version，main 这三个属性，分别代表包的名字、版本号、包的入口

注意:以上3点要求是一个规范的包结构必须遵守的格式，关于更多的约束，可以参考如下网址:
https://yarnpkg.com/zh-Hans/docs/package-json
