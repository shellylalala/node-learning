// 他俩是同一个对象
/**

console.log(exports);
console.log(module.exports);

console.log(exports === module.exports); // true
 */

const username = "zs";

exports.username = username; // 通过exports向外暴露属性
exports.age = 20; // 通过exports向外暴露属性
exports.sayHello = function () {
  // 通过exports向外暴露方法
  console.log("hello");
};
