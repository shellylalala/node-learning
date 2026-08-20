// 在自定义模块中，默认module.exports = {}

// 挂载属性
module.exports.username = "zs";

// 挂载方法
const sayHello = () => {
  console.log("hello");
};
module.exports.sayHello = sayHello;

// module.exports指向全新对象
// 导出以module.exports指向的对象为准
module.exports = {
  nickname: "ls",
  sayHi() {
    console.log("hi");
  },
};
